// Toàn bộ nội dung văn hóa nằm ở đây. Không thêm thông tin chưa kiểm chứng.
const TOUR = "https://3d.yoolab.vn/phongglb-zprojectc15740u448077";
const GROUPS = [
  "Hàng Thánh Mẫu",
  "Hàng Quan",
  "Hàng Chầu",
  "Hàng Ông Hoàng",
  "Hàng Thánh Cô",
  "Hàng Thánh Cậu",
];
// images: [{src:IMG.a,label:'Mặt trước',spots:[{x:50,y:30,note:'Cổ áo'}]}]; model: 'models/a.glb'
const ARTIFACTS = [
  {
    id: "SM-001",
    slug: "quan-lon-de-tam",
    name: "Trang phục Quan Lớn Đệ Tam",
    group: "Hàng Quan",
    phu: "Thoải phủ",
    alias: "Quan Tam Phủ",
    color: "Trắng",
    tint: "#fdfcf8",
    images: [
      {
        src: IMG.trang_phuc_quan_lon_de_tam,
        label: "Ảnh toàn thân",
        spots: [
          { x: 61, y: 35, note: "Khăn đội đầu" },
          { x: 59, y: 50, note: "Cổ áo và hoa văn thêu trước ngực" },
          { x: 57, y: 74, note: "Đai lưng" },
          { x: 87, y: 71, note: "Tay áo" },
        ],
      },
    ],
    model: "",
    desc: "Quan Lớn Đệ Tam thuộc hàng Ngũ vị Tôn Quan, gắn với miền sông nước. Trang phục màu trắng thường xuất hiện trong thực hành giá hầu này, thể hiện mối liên hệ với Thoải phủ.",
  },
  {
    id: "SM-002",
    slug: "co-bo-thoai",
    name: "Trang phục Cô Bơ Thoải",
    group: "Hàng Thánh Cô",
    phu: "Thoải phủ",
    alias: "Cô Bơ, Cô Ba Thoải",
    color: "Trắng",
    tint: "#f4f7f6",
    images: [
      {
        src: IMG.trang_phuc_co_bo_thoai,
        label: "Ảnh toàn thân",
        spots: [
          { x: 43, y: 8, note: "Khăn đội đầu" },
          { x: 53, y: 33, note: "Cổ áo" },
          { x: 83, y: 66, note: "Tay áo" },
        ],
      },
    ],
    model: "",
    desc: "Cô Bơ Thoải là một vị Thánh Cô gắn với miền sông nước. Trong một số hình thức diễn xướng, hình tượng Cô Bơ được thể hiện qua trang phục màu trắng và động tác chèo đò.",
  },
  {
    id: "SM-003",
    slug: "co-doi-thuong-ngan",
    name: "Trang phục Cô Đôi Thượng Ngàn",
    group: "Hàng Thánh Cô",
    phu: "Nhạc phủ",
    alias: "Cô Đôi",
    color: "Xanh lục",
    tint: "#cfe0d3",
    images: [
      {
        src: IMG.trang_phuc_co_doi_thuong_ngan,
        label: "Ảnh toàn thân",
        spots: [
          { x: 46, y: 9, note: "Khăn đội đầu" },
          { x: 51, y: 46, note: "Thắt lưng" },
          { x: 27, y: 56, note: "Tay áo" },
        ],
      },
    ],
    model: "",
    status: "Chờ người cung cấp hiện vật xác nhận tên gọi",
    desc: "Cô Đôi Thượng Ngàn là một vị Thánh Cô gắn với miền rừng núi (Nhạc phủ). Màu xanh lục thường được dùng để thể hiện mối liên hệ này.",
  },
];
const FIELDS = [
  "Bối cảnh văn hóa và nghi lễ",
  "Thành phần cấu tạo",
  "Chất liệu",
  "Kích thước",
  "Kỹ thuật chế tác",
  "Phân tích hoa văn",
  "Niên đại",
  "Nghệ nhân",
  "Chủ sở hữu",
  "Nguồn gốc",
  "Địa điểm thu thập",
  "Quyền sử dụng",
];
const REFS = [
  [
    "UNESCO: Quyết định 11.COM 10.B.37",
    "https://ich.unesco.org/en/decisions/11.COM/10.B.37",
  ],
  [
    "Cục Di sản văn hóa",
    "https://dsvh.gov.vn/thuc-hanh-tin-nguong-tho-mau-tam-phu-cua-nguoi-viet-tro-thanh-di-san-van-hoa-phi-vat-the-dai-dien-cua-nhan-loai-1536",
  ],
  [
    "Trưng bày tại Bảo tàng Phụ nữ Việt Nam",
    "https://dsvh.gov.vn/trung-bay-tin-nguong-tho-mau-tai-bao-tang-phu-nu-viet-nam-395",
  ],
  [
    "Ngô Đức Thịnh: Lên đồng, cuộc hành trình của các thần linh",
    "https://vanhoahoc.edu.vn/nghien-cuu/van-hoa-viet-nam/van-hoa-to-chuc-doi-song-ca-nhan/2546-ngo-duc-thinh-len-dong-cuoc-hanh-trinh-cua-cac-than-linh.html",
  ],
  [
    "Cô Bơ Thoải trong tâm thức dân gian",
    "https://vannghe.ninhbinh.gov.vn/hoa-lu-ninh-binh-do-thi-di-san-thien-nien-ky-tram-tich-va-tiep-bien/co-bo-thoai-trong-tam-thuc-dan-gian-425.html",
  ],
];
const INTRO =
  "Tín ngưỡng thờ Mẫu Tam phủ của người Việt là một hình thức thực hành tín ngưỡng dân gian gắn với việc tôn thờ các vị Thánh Mẫu đại diện cho miền trời, miền rừng núi và miền sông nước. Năm 2016, UNESCO ghi danh “Thực hành Tín ngưỡng Thờ Mẫu Tam phủ của người Việt” vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại. Việc ghi danh dành cho thực hành tín ngưỡng, không phải từng bộ trang phục hay dự án này.";
const ARTICLES = [
  ["tong-quan", "Tổng quan tín ngưỡng thờ Mẫu", INTRO, [0, 1]],
  ["than-linh", "Hệ thống thần linh và giá hầu", "", [3]],
  [
    "hau-dong",
    "Nghi lễ hầu đồng",
    "Nghi lễ hầu đồng cùng âm nhạc, trang phục, diễn xướng và không gian thờ tự là những phương diện văn hóa quan trọng của thực hành tín ngưỡng này.",
    [1, 3],
  ],
  ["trang-phuc", "Nghệ thuật trang phục", "", [2]],
  ["hat-van", "Hát văn và không gian thực hành", "", [1]],
  ["cong-dong", "Nghệ nhân và cộng đồng", "", []],
  ["so-hoa", "Bảo tồn và số hóa di sản", "", []],
];
