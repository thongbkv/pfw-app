import { toHash } from "@/utils";

export const RoomStatus: any = {
  trong: {
    name: "Đang trống",
    color: "#EF6A85",
    id: "trong",
    code: 1,
  },
  sapTrong: {
    name: "Sắp trống",
    id: "sapTrong",
    color: "#FF971A",
    code: 4,
  },
  dangTrongSapTrong: {
    name: "Đang trống & Sắp trống",
    icon: "dot1",
    code: 5,
  },
  dangO: {
    name: "Đang ở",
    id: "dangO",
    color: "#2AC6C5",
    code: 3,
  },
  dangCoc: {
    name: "Đang cọc",
    id: "dangCoc",
    color: "#00597F",
    code: 2,
  },
};

export const RoomStatusMap: any = {
  1: 'trong',
  2: 'dangCoc',
  3: 'dangO',
  4: 'sapTrong',
}

export const priceRange = [
  { name: "Tất cả khoảng giá", value: "all" },
  { name: "Dưới 3 triệu", value: "0-3000000" },
  { name: "3 - 5 triệu", value: "3000000-5000000" },
  { name: "5 - 7 triệu", value: "5000000-7000000" },
  { name: "7 - 10 triệu", value: "7000000-10000000" },
  { name: "10 - 15 triệu", value: "10000000-15000000" },
  { name: "Trên 15 triệu", value: "15000000-20000000" },
  { name: "Khoảng giá tuỳ chỉnh", value: "custom" },
];

export const priceRangeMap = toHash(priceRange, 'value');

export const areaOptions = [
  { name: "Dưới 20m2", value: "-20" },
  { name: "20 - 25 m2", value: "20-25" },
  { name: "25 - 30 m2", value: "25-30" },
  { name: "30 - 35 m2", value: "30-35" },
  { name: "35 - 40 m2", value: "35-40" },
  { name: "Trên 40m2", value: "40-" },
];

export const roomTypeOptions = [
  { name: "Studio", value: "4" },
  { name: "Duplex", value: "5" },
  { name: "1 phòng ngủ", value: "1" },
  { name: "2 phòng ngủ", value: "2" },
  { name: "3 phòng ngủ", value: "3" },
];

export const roomTypeOptionsMap = toHash(roomTypeOptions, 'value');

export const levelOptions = [
  { name: "Tầng trệt", value: "0" },
  { name: "Tầng 1", value: "1" },
  { name: "Tầng 2", value: "2" },
  { name: "Tầng 3", value: "3" },
  { name: "Tầng 4", value: "4" },
  { name: "Tầng 5", value: "5" },
  { name: "Tầng 6", value: "6" },
  { name: "Tầng 7", value: "7" },
  { name: "Tầng 8", value: "8" },
  { name: "Tầng 9", value: "9" },
  { name: "Tầng 10", value: "10" },
  { name: "Trên tầng 10", value: "11" },
];

export const levelOptionsMap = toHash(levelOptions, 'value');

export const huongNhinOption = [
  { name: "Hướng nhìn phố", value: "1" },
  { name: "Hướng nhìn sông", value: "2" },
  { name: "Hướng nhìn hồ", value: "3" },
  { name: "Hướng nhìn vườn", value: "4" },
  { name: "Hướng nhìn nội khu", value: "5" },
];

export const huongNhinOptionMap = toHash(huongNhinOption, 'value');


export const soPhongTamOptions = [
  { name: "1 phòng tắm", value: "1" },
  { name: "2 phòng tắm", value: "2" },
];

export const soPhongTamOptionsMap = toHash(soPhongTamOptions, 'value');

export const soNguoiOToiDaOptions = [
  { name: "1 người", value: "1" },
  { name: "2 người", value: "2" },
  { name: "3 người", value: "3" },
  { name: "4 người", value: "4" },
];

export const soNguoiOToiDaOptionsMap = toHash(soNguoiOToiDaOptions, 'value');

export const chinhSachOptions = [
  { name: "Nuôi thú cưng", value: "1" },
  { name: "Giờ giấc tự do", value: "2" },
  {
    name: "Thời gian thuê tối thiểu 3 tháng",
    value: "3",
  },
  { name: "Chủ nhà không ở cùng", value: "4" },
  { name: "Để xe điện", value: "5" },
];

export const chinhSachOptionsMap = toHash(chinhSachOptions, 'value');

export const specialOptionsMap: any = {
  "1": {name: "Nhà mới xây", icon: 'nhaMoiXay'},
  "2": {name: "Nội thất hiện đại", icon: "noiThatHienDai"},
  "3": {name: "Khu để xe rộng", icon: "khuDeXeRong"},
  "4": {name: "Khu dân cư cao cấp yên tĩnh", icon: "khuDanCuCaoCap"},
  "5": {name: "Vị trí trung tâm quận", icon: "viTriTrungTamQuan"},
  "6": {name: "Không gian xanh", icon: "khongGianXanh"},
}

export const tienIchChungOptions = [
  { name: "Ô tô đỗ cửa", value: "oToDoCua" },
  { name: "Khóa cổng thông minh", value: "khoaCongThongMinh" },
  { name: "Camera an ninh", value: "cameraAnNinh" },
  { name: "Bảo vệ 24/7", value: "baoVe247" },
  { name: "Bình chữa cháy", value: "binhChuaChay" },
  { name: "Thiết bị chữa cháy", value: "thietBiChuaChay" },
];
export const noiThatOptions = [
  { name: "Giường", value: "giuong" },
  { name: "Tủ", value: "tu" },
  { name: "Quần áo", value: "quanAo" },
  { name: "Bàn ăn", value: "banAn" },
  { name: "Sofa", value: "sofa" },
  { name: "Giá giày dép", value: "giaGiayDep" },
];
export const tienNghiOptions = [
  { name: "Ban công", value: "banCong" },
  { name: "Điều hòa", value: "dieuHoa" },
  { name: "Bình nóng lạnh", value: "binhNongLanh" },
  { name: "Chăn ga đệm gối", value: "chanGaDemGoi" },
  { name: "Internet", value: "internet" },
  { name: "Tủ lạnh", value: "tuLanh" },
];

export const roomOrderOptions = [
  { name: "Ngày tác động mới nhất", value: "1", },
  { name: "Ngày tác động cũ nhất", value: "2" },
  { name: "Giá từ thấp tới cao", value: "3" },
  { name: "Giá từ cao tới thấp", value: "4"},
  { name: "Tầng từ thấp tới cao", value: "5" },
  { name: "Tầng từ cao tới thấp", value: "6" },
]