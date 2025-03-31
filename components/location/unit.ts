// Định nghĩa interface cho tọa độ
interface Coordinates {
  latitude: number; // Vĩ độ (latitude)
  longitude: number; // Kinh độ (longitude)
}

// Hàm chuyển đổi độ sang radian
const toRadians = (degrees: number): number => {
  return degrees * (Math.PI / 180);
};

// Hàm tính khoảng cách giữa hai tọa độ
export const calculateDistance = (
  coord1: Coordinates,
  coord2: Coordinates,
  unit: 'km' | 'miles' | 'meters' = 'meters' // Thêm đơn vị meters
): number => {
  const R = 6371; // Bán kính Trái Đất (km)
  const dLat = toRadians(coord2.latitude - coord1.latitude); // Chênh lệch vĩ độ
  const dLon = toRadians(coord2.longitude - coord1.longitude); // Chênh lệch kinh độ

  const lat1 = toRadians(coord1.latitude);
  const lat2 = toRadians(coord2.latitude);

  // Công thức Haversine
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  // Khoảng cách (km)
  let distance = R * c;

  // Chuyển đổi đơn vị theo yêu cầu
  if (unit === 'meters') {
    distance = distance * 1000; // Chuyển từ km sang meters
  } else if (unit === 'miles') {
    distance = distance * 0.621371; // Chuyển từ km sang miles
  }

  return Number(distance.toFixed(2)); // Làm tròn đến 2 chữ số thập phân
};