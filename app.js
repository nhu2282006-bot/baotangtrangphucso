const $ = (s) => document.querySelector(s),
  app = $("#app");
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
const pages = {
  "": "Trang chủ",
  "bo-suu-tap": "Bộ sưu tập",
  "bao-tang-3d": "Không gian 3D",
  "tu-lieu": "Tư liệu văn hóa",
  "ve-du-an": "Về dự án",
};
const short = (a) => a.name.replace(/^Trang phục /, "");
const link = (a) => "#/hien-vat/" + a.slug;
const featured = ARTIFACTS.slice(0, 3);
const refs = (ids) =>
  ids
    .map(
      (i) =>
        `<a class="row" href="${REFS[i][1]}" target="_blank" rel="noopener">${REFS[i][0]} <span>↗</span></a>`,
    )
    .join("");
const wrap = (html) => `<section class="wrap pad">${html}</section>`;
const cards = (list) =>
  `<div class="grid">${list.map((a) => `<a class="card" href="${link(a)}"><div class="photo"><img src="${a.images[0]?.src || IMG.anh_trung_canh}" alt="${a.name}"></div><small>${a.group} · ${a.phu}</small><h3>${short(a)} <span>↗</span></h3></a>`).join("")}</div>`;
const tourButton = '<a class="btn" href="#/bao-tang-3d">Tham quan 3D ↗</a>';
const compare = () =>
  `<div class="compare"><h2>Nhìn gần nếp áo</h2><div><p>Quan Lớn Đệ Tam và Cô Bơ cùng gắn với Thoải phủ. Hãy nhìn cách hai bộ trang phục sử dụng sắc trắng, rồi đối chiếu phần khăn và cổ áo.</p><p>Chuyển từ Cô Bơ sang Cô Đôi Thượng Ngàn, bạn có thể nhận ra điều gì thay đổi trong cách phối màu của hai bộ trang phục cùng hàng Thánh Cô?</p></div></div>`;
function home() {
  return (
    `<div class="hero"><div class="wrap split">
 <div class="copy"><div class="label">Bảo tàng số trang phục hầu đồng</div>
 <h1 class="brand">Sắc Mẫu</h1>
 <p>Khám phá tín ngưỡng thờ Mẫu của người Việt qua ba bộ trang phục, từ sắc áo đến từng đường thêu.</p>
 <div class="actions"><a class="btn" href="#/bo-suu-tap">Khám phá bộ sưu tập →</a><a class="textlink" href="#/bao-tang-3d">Tham quan 3D ↗</a></div></div>
 <div class="arch"><img src="${IMG.anh_chu_dao}" alt="Trang phục xanh thêu vàng trong thực hành nghi lễ"><small>Ảnh minh họa</small></div></div></div>` +
    wrap(
      `<div class="heading"><h2>Ba bộ trang phục</h2><a href="#/bo-suu-tap">Xem bộ sưu tập →</a></div>${cards(featured)}${compare()}`,
    ) +
    `<div class="blush"><div class="wrap split pad"><img class="wide" src="${IMG.anh_trung_canh}" alt="Không gian thờ tự"><div><h2>Trong không gian đền phủ</h2><p>Trang phục, âm nhạc và động tác diễn xướng cùng góp phần thể hiện hình tượng từng vị Thánh.</p><a class="textlink" href="#/tu-lieu">Đọc tư liệu văn hóa →</a></div></div></div>`
  );
}
let query = "",
  group = "",
  phu = "";
const options = (key) =>
  [...new Set(ARTIFACTS.map((a) => a[key]))]
    .map((x) => `<option>${x}</option>`)
    .join("");
function collection() {
  return wrap(
    `<h1>Bộ sưu tập</h1><form id="filters"><input type="search" aria-label="Tìm giá hầu hoặc trang phục" placeholder="Tìm giá hầu, trang phục, tên gọi khác…" id="q"><select id="group" aria-label="Hàng Thánh"><option value="">Tất cả hàng Thánh</option>${options("group")}</select><select id="phu" aria-label="Phủ"><option value="">Tất cả các phủ</option>${options("phu")}</select><button type="button" id="clear">Xóa lọc</button></form><p id="count" aria-live="polite"></p><div id="results"></div>`,
  );
}
function filter() {
  query = $("#q").value;
  group = $("#group").value;
  phu = $("#phu").value;
  const words = norm(query).trim().split(/\s+/);
  const out = ARTIFACTS.filter(
    (a) =>
      words.every((w) =>
        norm(
          ["giá hầu", a.name, a.alias, a.id, a.group, a.phu, a.color].join(" "),
        ).includes(w),
      ) &&
      (!group || a.group === group) &&
      (!phu || a.phu === phu),
  );
  $("#count").textContent = out.length
    ? out.length + " trang phục"
    : "Không tìm thấy trang phục. Hãy thử tên khác hoặc xóa bộ lọc.";
  $("#results").innerHTML = cards(out);
}
function detail(a) {
  if (!a) return wrap('<a href="#/bo-suu-tap">Trở lại bộ sưu tập</a>');
  const photos = a.images
    .map(
      (i) =>
        `<figure><div class="shot"><img src="${i.src}" alt="${short(a)} — ${i.label}">${(i.spots || []).map((p) => `<button class="spot" style="left:${p.x}%;top:${p.y}%" aria-label="${esc(p.note)}">+</button>`).join("")}</div><figcaption aria-live="polite">${esc(i.credit || "Ảnh minh họa")} · Chọn dấu + để xem chi tiết</figcaption></figure>`,
    )
    .join("");
  return wrap(`<a href="#/bo-suu-tap">← Bộ sưu tập</a><div class="split detail"><div>${photos}</div><article><small>${a.id} · ${a.group} · ${a.phu}</small><h1>${short(a)}</h1><p>${esc(a.desc)}</p><p>Tên gọi khác · ${a.alias}<br>Màu thường gặp · ${a.color}</p>${a.status ? '<p class="note">' + esc(a.status) + "</p>" : ""}
 ${FIELDS.filter((k) => a.fields?.[k])
   .map((k) => `<p><b>${k}</b> · ${esc(a.fields[k])}</p>`)
   .join("")}
 ${a.model ? `<a class="btn" href="#/bao-tang-3d/${a.slug}">Xem mô hình 3D</a>` : tourButton}
 <p><a class="textlink" href="#/tu-lieu">Tư liệu văn hóa và nguồn tham khảo →</a></p></article></div>
 <h2>Khám phá tiếp</h2>${cards(ARTIFACTS.filter((x) => x !== a).slice(0, 3))}`);
}
function tour(a) {
  const models = ARTIFACTS.filter((x) => x.model);
  if (a?.model && !document.querySelector("script[type=module]"))
    document.head.append(
      Object.assign(document.createElement("script"), {
        type: "module",
        src: "https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js",
      }),
    );
  return wrap(`<h1>${a?.model ? short(a) : "Không gian 3D"}</h1>
 ${models.length ? `<div class="actions"><a href="#/bao-tang-3d">Toàn phòng</a>${models.map((x) => `<a href="#/bao-tang-3d/${x.slug}">${short(x)}</a>`).join("")}</div>` : ""}
 ${a?.model ? `<model-viewer camera-controls src="${esc(a.model)}" alt="${a.name}"></model-viewer><p id="loading">Đang tải mô hình…</p><button id="reset">Đặt lại góc nhìn</button> <button id="full">Toàn màn hình</button> <a href="${link(a)}">Về hồ sơ</a>` : `<p>Phòng trưng bày trên YooLife · <a class="textlink" href="${TOUR}" target="_blank" rel="noopener">Mở trong thẻ mới ↗</a></p><iframe src="${TOUR}" title="Phòng trưng bày YooLife" allowfullscreen></iframe>`}`);
}
function culture() {
  return wrap(`<div class="reading"><h1>Tư liệu văn hóa</h1>${ARTICLES.filter(
    (x) => x[2],
  )
    .map(
      (x) =>
        `<article id="${x[0]}"><h2>${x[1]}</h2><p>${x[2]}</p>${refs(x[3])}</article>`,
    )
    .join("")}
 <h2>Giá hầu và trang phục</h2><p>Trong một buổi hầu đồng, mỗi giá hầu gắn với một vị Thánh. Chọn tên dưới đây để tìm hiểu từng bộ trang phục trong dự án.</p>
 ${ARTIFACTS.map((a) => `<a class="row" href="${link(a)}">${short(a)} · ${a.group} · ${a.phu} →</a>`).join("")}
 <h2 id="nguon">Nguồn tham khảo</h2>${refs(REFS.map((_, i) => i))}</div>`);
}
function about() {
  return wrap(`<div class="reading"><h1>Về dự án</h1><p>Sắc Mẫu là dự án sinh viên ngành Quản trị Tài nguyên và Di sản, Trường Khoa học Liên ngành và Nghệ thuật – ĐHQGHN. Nhóm thử nghiệm số hóa ba bộ trang phục hầu đồng và giới thiệu bối cảnh sử dụng của từng bộ.</p><h2>Vì sao chọn ba bộ?</h2><p>Quan Lớn Đệ Tam và Cô Bơ cho phép đối chiếu trang phục cùng phủ nhưng khác hàng. Cô Bơ và Cô Đôi Thượng Ngàn mở ra góc nhìn về trang phục cùng hàng nhưng khác phủ.</p><h2>Hành trình số hóa</h2><p>Nhóm hướng tới việc đối chiếu tư liệu với người thực hành, chụp các chi tiết trang phục, lập hồ sơ và trưng bày trên YooLife. Ảnh minh họa được ghi chú riêng. Mô hình của từng bộ sẽ xuất hiện khi có tệp 3D.</p>
 <h2>Nhóm thực hiện</h2><p>24DS2 · VNU-SIS</p><p>Nguyễn Phương Anh, Nguyễn Thị Thuỳ Linh, Hoàng Thị Quỳnh Mai, Nguyễn Thị Phương Ngân, Đinh Thị Tâm Như và Trần Thị Minh Tuyết.</p>${tourButton}</div>`);
}
let internal = false,
  version = 0;
async function api(path, data) {
  const res = await fetch(
    "api/" + path,
    data
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Sac-Mau": "1" },
          body: JSON.stringify(data),
        }
      : { cache: "no-store" },
  );
  if (!res.ok)
    throw Error(
      "Không thể thực hiện. Kiểm tra tài khoản, quyền truy cập hoặc tải lại trang.",
    );
  return res.json();
}
async function staff(v) {
  if (!internal) {
    app.innerHTML = wrap(
      "<h1>Khu vực nội bộ</h1><p>Chỉ khả dụng trên máy chủ của nhóm.</p>",
    );
    return;
  }
  const { role, drafts } = await api("session");
  if (v !== version) return;
  app.innerHTML =
    wrap(`<div class="reading"><h1>${role || "Đăng nhập nội bộ"}</h1>
 ${
   !role
     ? `<form id="login"><label>Tài khoản<input name="name" autocomplete="username" required></label><label>Mật khẩu<input name="password" type="password" autocomplete="current-password" required></label><button class="btn">Đăng nhập</button></form>`
     : `<button id="logout">Đăng xuất</button>${ARTIFACTS.map((a) => `<form class="edit" data-id="${a.id}"><h3>${short(a)}</h3><p>${esc(a.desc)}</p><label>Bản thảo mô tả<textarea name="desc" required maxlength="4000">${esc(drafts[a.id] ?? a.desc)}</textarea></label><button value="draft">Lưu nháp</button> ${role === "Quản trị viên" ? '<button class="btn" value="publish">Xuất bản</button>' : ""}<output></output></form>`).join("")}`
 }<p id="msg" role="alert"></p></div>`);
  $("#logout")?.addEventListener("click", async () => {
    await api("logout", {});
    render();
  });
  app.onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target,
      data = Object.fromEntries(new FormData(f));
    try {
      if (f.id === "login") {
        await api("login", data);
        return render();
      }
      const action = e.submitter.value;
      await api(action, { ...data, id: f.dataset.id });
      if (action === "publish") {
        ARTIFACTS.find((a) => a.id === f.dataset.id).desc = data.desc;
        f.querySelector("p").textContent = data.desc;
      }
      f.querySelector("output").textContent =
        action === "draft" ? " Đã lưu nháp" : " Đã xuất bản";
    } catch (err) {
      (f.querySelector("output") || $("#msg")).textContent = err.message;
    }
  };
}
const menu = $("#menu"),
  nav = $("#nav");
function toggle(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
nav.onclick = () => toggle(false);
document.onkeydown = (e) => {
  if (e.key === "Escape") toggle(false);
};
function render() {
  const v = ++version;
  let [r, s] = location.hash.slice(2).split("/");
  if (["gia-hau", "tim-kiem"].includes(r)) r = "bo-suu-tap";
  if (r === "dang-nhap") r = "quan-tri";
  const a = ARTIFACTS.find((x) => x.slug === s);
  const current = r === "hien-vat" ? "bo-suu-tap" : r;
  nav.innerHTML = Object.entries(pages)
    .map(
      ([k, name]) =>
        `<a href="#/${k}" ${current === k ? 'aria-current="page"' : ""}>${name}</a>`,
    )
    .join("");
  toggle(false);
  app.onsubmit = null;
  document.title = (a ? short(a) : pages[r] || "Nội bộ") + " | Sắc Mẫu";
  switch (r) {
    case "bo-suu-tap":
      app.innerHTML = collection();
      function restore() {
        $("#q").value = query;
        $("#group").value = group;
        $("#phu").value = phu;
        filter();
      }
      $("#filters").oninput = filter;
      $("#filters").onsubmit = (e) => e.preventDefault();
      $("#clear").onclick = () => {
        query = group = phu = "";
        restore();
      };
      restore();
      break;
    case "hien-vat":
      app.innerHTML = detail(a);
      break;
    case "tu-lieu":
      app.innerHTML = culture();
      break;
    case "ve-du-an":
      app.innerHTML = about();
      break;
    case "bao-tang-3d":
      app.innerHTML = tour(a);
      if (a?.model) {
        const m = $("model-viewer");
        m.onload = () => ($("#loading").textContent = "");
        m.addEventListener(
          "error",
          () => ($("#loading").textContent = "Không tải được mô hình."),
        );
        $("#reset").onclick = () => {
          m.cameraOrbit = "auto auto auto";
          m.fieldOfView = "auto";
        };
        $("#full").onclick = () => m.requestFullscreen?.();
      }
      break;
    case "quan-tri":
      app.innerHTML = "";
      staff(v).catch(() => {
        if (v === version) app.textContent = "Không kết nối được máy chủ.";
      });
      break;
    default:
      app.innerHTML = home();
  }
  app.focus({ preventScroll: true });
  scrollTo(0, 0);
  if (r === "tu-lieu" && s) document.getElementById(s)?.scrollIntoView();
}
app.onclick = (e) => {
  const b = e.target.closest(".spot");
  if (!b) return;
  const fig = b.closest("figure");
  fig
    .querySelectorAll(".spot")
    .forEach((x) => x.classList.toggle("selected", x === b));
  fig.querySelector("figcaption").textContent = b.getAttribute("aria-label");
};
window.onhashchange = render;
render();
if (document.documentElement.hasAttribute("data-internal"))
  api("public")
    .then((data) => {
      if (!data.sacMau) return;
      internal = true;
      $("#staff").hidden = false;
      ARTIFACTS.forEach((a) => (a.desc = data.items[a.id] || a.desc));
      if (/^#\/(quan-tri|dang-nhap|hien-vat)/.test(location.hash)) render();
    })
    .catch(() => {});
