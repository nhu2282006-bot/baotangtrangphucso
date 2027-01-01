// Máy chủ nội bộ cho buổi trình diễn, chỉ lắng nghe trên máy này.
import http from "node:http";
import fs from "node:fs";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { homedir } from "node:os";
import { join } from "node:path";
const accounts = new Map([
  ["admin", ["Quản trị viên", process.env.ADMIN_PASSWORD]],
  ["reviewer", ["Kiểm duyệt viên", process.env.REVIEW_PASSWORD]],
]);
if (
  [...accounts.values()].some((x) => !x[1] || x[1].length < 12) ||
  process.env.ADMIN_PASSWORD === process.env.REVIEW_PASSWORD
)
  throw Error("Cần đặt hai mật khẩu khác nhau, mỗi mật khẩu từ 12 ký tự.");
const sessions = new Map(),
  db = join(homedir(), ".sacmau-data.json");
const state = fs.existsSync(db)
  ? JSON.parse(fs.readFileSync(db, "utf8"))
  : { drafts: {}, items: {} };
let failures = [];
const port = Number(process.env.PORT || 8080);
const types = {
  html: "text/html; charset=utf-8",
  css: "text/css",
  js: "text/javascript",
  ttf: "font/ttf",
  woff2: "font/woff2",
  glb: "model/gltf-binary",
};
http
  .createServer(async (req, res) => {
    const send = (code, obj = {}) => {
      res.writeHead(code, {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      });
      res.end(JSON.stringify(obj));
    };
    try {
      if (
        !["localhost:" + port, "127.0.0.1:" + port].includes(req.headers.host)
      )
        return send(403);
      const path = req.url.split("?")[0];
      if (!path.startsWith("/api/")) {
        const file = path === "/" ? "index.html" : path.slice(1);
        if (
          !/^(index\.html|style\.css|(images|data|app)\.js|fonts\/[\w-]+\.(woff2|ttf)|models\/[\w-]+\.glb)$/.test(
            file,
          )
        )
          return send(404);
        const src = new URL(file, import.meta.url);
        if (!fs.existsSync(src)) return send(404);
        res.writeHead(200, { "Content-Type": types[file.split(".").pop()] });
        if (file === "index.html")
          return res.end(
            fs
              .readFileSync(src, "utf8")
              .replace("<html ", "<html data-internal "),
          );
        return fs.createReadStream(src).pipe(res);
      }
      const token = req.headers.cookie?.match(/(?:^|; *)smid=([a-f0-9]+)/)?.[1];
      const now = Date.now();
      for (const [key, s] of sessions) if (s.until < now) sessions.delete(key);
      const role = sessions.get(token)?.role;
      if (path === "/api/public")
        return send(200, { sacMau: true, items: state.items });
      if (path === "/api/session")
        return send(200, role ? { role, drafts: state.drafts } : {});
      if (
        req.method !== "POST" ||
        req.headers["x-sac-mau"] !== "1" ||
        (req.headers.origin &&
          req.headers.origin !== "http://" + req.headers.host)
      )
        return send(403);
      let raw = "";
      req.setEncoding("utf8");
      for await (const part of req) {
        raw += part;
        if (raw.length > 24000) return send(413);
      }
      const { name, password, id, desc } = JSON.parse(raw);
      if (path === "/api/login") {
        failures = failures.filter((x) => now - x < 60000);
        if (failures.length >= 10) return send(429);
        const account = accounts.get(name);
        const input = Buffer.from(String(password)),
          expected = Buffer.from(account?.[1] || "");
        if (
          !account ||
          input.length !== expected.length ||
          !timingSafeEqual(input, expected)
        ) {
          failures.push(now);
          return send(401);
        }
        const key = randomBytes(32).toString("hex");
        sessions.delete(token);
        sessions.set(key, { role: account[0], until: now + 3600000 });
        res.setHeader(
          "Set-Cookie",
          "smid=" +
            key +
            "; Path=/api; HttpOnly; SameSite=Strict; Max-Age=3600",
        );
        return send(200);
      }
      if (!role) return send(401);
      if (path === "/api/logout") {
        sessions.delete(token);
        return send(200);
      }
      if (
        !/^SM-\d+$/.test(id) ||
        typeof desc !== "string" ||
        !desc.trim() ||
        desc.length > 4000
      )
        return send(400);
      if (path === "/api/publish" && role === "Quản trị viên") {
        state.items[id] = desc;
        delete state.drafts[id];
      } else if (path === "/api/draft") state.drafts[id] = desc;
      else return send(403);
      fs.writeFileSync(db + ".tmp", JSON.stringify(state), { mode: 0o600 });
      fs.renameSync(db + ".tmp", db);
      send(200);
    } catch {
      send(400);
    }
  })
  .listen(port, "127.0.0.1", () => console.log("http://127.0.0.1:" + port));
