# Thông báo có phiên bản mới của app

## Mục đích
Nhắc người dùng iOS/Android cập nhật khi có bản mới trên store, và buộc cập nhật khi bản đang chạy quá cũ. Không sửa backend: cấu hình đặt trên Firebase Remote Config.

## Mục tiêu / Không phải mục tiêu
- Có: soft update (nhắc, cho "Để sau"), force update (modal không đóng được).
- Không: OTA (`expo-updates`), push thông báo bản mới, real-time (`onConfigUpdated`), web.

## Hướng đã cân nhắc
1. Remote Config (chọn): không đụng backend, đổi cấu hình trên Console, app đã dùng `@react-native-firebase`.
2. Endpoint backend: phải sửa và deploy backend.
3. `expo-updates`: chỉ phủ JS bundle, không thay được thông báo bản store.

## Cấu hình (Firebase Remote Config, key tách riêng)
| Key | Ý nghĩa | Default trong app |
|---|---|---|
| `ios_latest_version`, `android_latest_version` | Bản mới nhất trên store | rỗng = không nhắc |
| `ios_min_version`, `android_min_version` | Dưới bản này thì force | rỗng = không force |
| `ios_store_url`, `android_store_url` | Link store (ghi đè, tùy chọn) | iOS `itms-apps://itunes.apple.com/app/id6740810393`; Android `market://details?id=com.phongtot.forwork` |
| `update_message` | Nội dung modal (tùy chọn) | câu mặc định |

Default nằm trong code (`DEFAULTS`), không dùng `setDefaults` của Firebase. Giá trị rỗng/khoảng trắng hoặc key chưa khai báo → dùng default.

## Hành vi
- Version hiện tại: `Application.nativeApplicationVersion`.
- So sánh: tách theo `.`, so từng đoạn số, thiếu coi là 0. Có đoạn không phải số → cấu hình không hợp lệ → bỏ qua.
- `current < min` → `force`; `current < latest` → `soft`; còn lại `none`.
- Kiểm tra khi: khởi động mới (luôn); quay lại foreground nếu đã quá 8 giờ kể từ lần kiểm tra trước (lưu trong bộ nhớ); nếu đang `force` thì kiểm tra mỗi lần quay lại foreground.
- "Để sau" chỉ đóng modal đến lần kiểm tra kế tiếp. Không dùng AsyncStorage.
- Fetch: `minimumFetchIntervalMillis` 15 phút (production), 0 (dev). Lỗi mạng/lỗi parse → bỏ qua, không hiện gì.
- Web: tắt (file `.web.ts` rỗng).

## Phát hành
Chờ bản lên store rồi mới sửa `*_latest_version` trên Console và Publish. Chỉ nâng `*_min_version` khi cần buộc cập nhật. Cần build native lại sau khi thêm `@react-native-firebase/remote-config` và `expo-application`.

Remote Config đặt trên Firebase project `phongtotforwork` (riêng với phongtot).

`FirebaseApp.configure()` cho SDK 58 đã được patch sẵn trong `patches/@react-native-firebase+app`, không cần config plugin riêng như phongtot.

## Để builder quyết
Giao diện modal giống phongtot (sóng góc trái, icon tải xuống, nút "Cập nhật ngay", "Để sau"); font theo mặc định `Heading` / `Text` / `ButtonText` của app. Gắn ở root layout.
