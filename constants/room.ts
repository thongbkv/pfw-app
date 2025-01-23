export const RoomStatus: any = {
  trong: {
    name: "Đang trống",
    color: "#EF6A85",
    id: "trong",
  },
  sapTrong: {
    name: "Sắp trống",
    id: "sapTrong",
    color: "#FF971A",
  },
  dangTrongSapTrong: {
    name: "Đang trống & Sắp trống",
    icon: "dot1",
  },
  dangO: {
    name: "Đang ở",
    id: "dangO",
    color: "#2AC6C5",
  },
  dangCoc: {
    name: "Đang cọc",
    id: "dangCoc",
    color: "#00597F",
  },
};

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

export const areaOptions = [
  { name: "Dưới 20m2", value: "0-20" },
  { name: "20 - 25 m2", value: "20-25" },
  { name: "25 - 30 m2", value: "25-30" },
  { name: "30 - 35 m2", value: "30-35" },
  { name: "35 - 40 m2", value: "35-40" },
  { name: "Trên 40m2", value: "0-20" },
];

export const roomTypeOptions = [
  { name: "Studio", value: "studio" },
  { name: "Duplex", value: "duplex" },
  { name: "1 phòng ngủ", value: "1-bed-room" },
  { name: "2 phòng ngủ", value: "2-bed-room" },
  { name: "3 phòng ngủ", value: "3-bed-room" },
];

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
  { name: "Trên tầng 10", value: ">10" },
];

export const huongNhinOption = [
  { name: "Hướng nhìn phố", value: "huongNhinPho" },
  { name: "Hướng nhìn sông", value: "huongNhinSong" },
  { name: "Hướng nhìn hồ", value: "huongNhinHo" },
  { name: "Hướng nhìn vườn", value: "huongNhinVuon" },
  { name: "Hướng nhìn nội khu", value: "huongNhinNoiKhu" },
];

export const soPhongTamOptions = [
  { name: "1 phòng", value: "motPhong" },
  { name: "2 phòng", value: "haiPhong" },
];

export const soNguoiOToiDaOptions = [
  { name: "1 người", value: "motNguoi" },
  { name: "2 người", value: "haiNguoi" },
  { name: "3 người", value: "baNguoi" },
  { name: "4 người", value: "bonNguoi" },
];

export const chinhSachOptions = [
  { name: "Nuôi thú cưng", value: "nuoiThuCung" },
  { name: "Giờ giấc tự do", value: "gioGiacTuDo" },
  {
    name: "Thời gian thuê tối thiểu 3 tháng",
    value: "thoiGianThueToiThieu3Thang",
  },
  { name: "Chủ nhà không ở cùng", value: "chuNhaKhongOCung" },
];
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
  { name: "Ngày tác động mới nhất", value: "updated-at-desc" },
  { name: "Ngày tác động cũ nhất", value: "updated-at-asc" },
  { name: "Giá từ thấp tới cao", value: "price-at-asc" },
  { name: "Giá từ cao tới thấp", value: "price-at-desc" },
  { name: "Tầng từ thấp tới cao", value: "level-at-asc" },
  { name: "Tầng từ cao tới thấp", value: "level-at-desc" },
]