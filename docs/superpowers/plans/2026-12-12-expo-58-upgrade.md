# Kế hoạch nâng Expo SDK 52 → 58 (phongtotfw)

Ngày lập: 12/12/2026. Trạng thái: **mã đã lên SDK 58, Android build được; chưa chạy thử bản build, chưa biên dịch iOS.** Xem "Tiến độ triển khai" bên dưới.
Tham khảo: `../phongtotfr2/docs/superpowers/plans/2026-12-11-expo-58-upgrade.md` (đi từ 54; dự án này đi từ 52 nên có thêm hai mốc và nhiều việc hơn).

## Tiến độ triển khai

### Mốc 0: xong phần mã (12/12/2026)

- Đã commit bản sửa đăng nhập: `29f91b7`.
- Ghim Node 24.15.0 (`.nvmrc`, `engines`), Yarn 1.22.22. `yarn check --integrity` lỗi trên `node_modules` cũ (cài bằng Node 20), cài lại theo lockfile thì đạt; 3 patch áp được.
- Khai báo `buffer@^5.7.1`, `tailwind-merge@1.14.0` (đúng bản đang dùng, `node_modules` không đổi phiên bản).
- Prebuild ra bản sao và so: `android/` giống hệt, `ios/` chỉ khác phần cũ còn sót. **Không thấy chỗ sửa tay**, có thể sinh lại.
- Thêm `android/` vào `.gitignore` (trước đó chưa bị ignore nên EAS sẽ tải lên và không đồng bộ cấu hình từ `app.json`).

Baseline SDK 52:

| Kiểm tra | Kết quả |
| --- | --- |
| `tsc --noEmit` | 52 lỗi |
| Lint | chưa cấu hình ESLint, bỏ qua |
| `expo-doctor` | 15/18: thư mục native cùng cấu hình `app.json`; `expo-av` không còn bảo trì và một số gói thiếu metadata; nhiều gói lệch phiên bản của SDK 52 |
| `expo export` iOS, Android | đạt |
| `expo export` web | **lỗi có sẵn**: `react-native-maps` import module native |

Còn lại:

- [ ] Giữ một bản build SDK 52 cài trên máy để đối chiếu và thử cập nhật đè.

### SDK 52 → 53: xong phần mã (12/12/2026), chưa chạy thử trên máy

- `expo@53.0.27`, `react-native@0.79.6`, `react@19.0.0`, `expo-router@5.1.11`, TypeScript 5.8, Reanimated 3.17.
- Patch: bỏ `expo-dev-menu` (upstream đã sửa). Bỏ `expo-media-library`, thay bằng `android.blockedPermissions` trong `app.json`. Tác dụng thật của patch là loại quyền `READ_MEDIA_*`; đã prebuild thử và xác nhận manifest vẫn loại 4 quyền này. **Không được bỏ `blockedPermissions`.**
- Patch `expo-sharing` vẫn áp được trên 13.1.5 (đổi tên file). Chưa build native nên chưa biết có biên dịch được không.
- `react-native-svg-transformer` lên 1.5.3 (bản 1.5.0 làm export thất bại).
- `react-navigation`: để tự lên bản mới nhất thì `expo-router` không bundle được (thiếu `query-string`). Đã ghim bằng `resolutions` trong `package.json`, mỗi gói còn một bản. **Gỡ `resolutions` ở mốc 56.**
- React 19 bỏ qua `defaultProps`: `components/ui/text` chuyển sang giá trị mặc định của prop, giữ giới hạn cỡ chữ.
- `tsconfig.json`: bỏ `"module": "commonjs"` (không hợp với `expo/tsconfig.base` mới).
- `FirebaseApp.configure()` vẫn được chèn vào AppDelegate khi prebuild.

| Kiểm tra | Kết quả |
| --- | --- |
| Export iOS, Android | đạt |
| Export web | lỗi `react-native-maps` như baseline |
| `expo-doctor` | 17/18 (chỉ còn metadata gói) |
| `tsc` | 70 lỗi (baseline 52) |

`tsc` tăng chủ yếu do các gói `@gluestack-ui` cũ không khớp kiểu React 19 (`components/ui` và các nơi dùng Modal/Actionsheet). Bundle được không có nghĩa là chạy đúng.

**Chạy thử trên Expo Go (lần 1):** lỗi `BackHandler.removeEventListener is not a function` ở `Modal`. Gluestack/react-native-aria bản cũ gọi API mà React Native đã bỏ. Đã nâng các gói `@gluestack-ui/*` lên bản fr2 dùng ở SDK 53 và ghim `interactions` 0.2.16, `hooks` 0.1.13, `react-native-aria` 0.1.7 qua `resolutions`. Export iOS, Android đạt; người dùng thử trên Android báo ổn (12/12/2026).

**Chạy thử (lần 2, Android):** menu "Mở rộng" từ 2 cột thành 1 cột. Log cho thấy `components/ui/grid` tính đúng 2 cột nhưng ô vẫn rộng 100% (`flexBasis` không có tác dụng, chưa rõ vì sao). Menu đã bỏ `Grid`, dùng flex với ô rộng 48,8%.

- [ ] `Grid` còn dùng ở `FormCheckbox`, `FormRadio`, `ListItems`, `job/Form`, `report`, bộ chọn ngày/tháng/năm. **Cần xem trên máy**; nếu cũng hỏng thì sửa trong `Grid` một lần.

Còn lại:

- [ ] **Chạy thử Gluestack trên máy** (modal, actionsheet, toast, select, menu). Kết quả quyết định có chuyển sang `@gluestack-ui/core` 3 hay không.

### SDK 53 → 54: đã build được cả hai nền tảng (13/12/2026), chưa chạy bản build

- `expo@54`, `react-native@0.81.5`, `react@19.1.0`, `expo-router@6`, Reanimated 4.1 + `react-native-worklets`, NativeWind 4.2. `expo-doctor` 18/18.
- Gỡ `resolutions` của `react-navigation` (router 6 dùng bản mới).
- `expo-av` → `expo-video` trong `components/gallery/Carousel.tsx`.
- `expo-file-system` khai báo trong `package.json`, import `/legacy`.
- Chia sẻ media: patch `expo-sharing` **không còn áp được dù `patch-package` vẫn báo ✔**. Đã chuyển sang `react-native-share@12.3.1` + patch của fr2. Android không xóa file tạm ngay sau khi chia sẻ.
- Máy này: gem `json` 3.2.0 làm `pod install` lỗi `unknown keyword: quirks_mode`.
- Export iOS, Android đạt.
- iOS: build đầu lỗi `include of non-modular header` (`react-native-maps` với `useFrameworks: static`). Thêm `ios.buildReactNativeFromSource: true` vào `app.json` → **build giả lập thành công** (Xcode 26.2). Chưa chạy app.
- Android: **build debug thành công**; APK không có quyền `READ_MEDIA_*`. Lưu ý: build trong thư mục dưới `/tmp` thì `reanimated` báo thiếu `libworklets.so`; build ở đường dẫn thường thì đạt.
- [ ] Cài bản build lên máy và thử: chia sẻ Zalo, video, tràn viền, bản đồ.

### SDK 54 → 55: xong phần mã (13/12/2026), chưa chạy thử

- `expo@55`, `react-native@0.83.10`, `react@19.2.0`, `expo-router@55`, Maps 1.27.2, Reanimated 4.2.1.
- Bỏ `newArchEnabled` (không còn trong schema), gỡ `expo-navigation-bar` (không dùng).
- `ColorSchemeName` có thêm `unspecified`: sửa trong `gluestack-ui-provider`.
- `expo-media-library` entry chính vẫn là API cũ ở bản này, xử lý ở mốc 56.
- `expo-doctor` 20/20, `tsc` 70, export iOS/Android đạt. Prebuild thử: quyền `READ_MEDIA_*` vẫn bị loại, Firebase vẫn được chèn.

### SDK 55 → 56: xong phần mã (13/12/2026), chưa chạy thử

- `expo@56`, `react-native@0.85.3`, `expo-router@56`, TypeScript 6.
- Codemod `sdk-56-expo-router-react-navigation-replace` + sửa tay 2 type `native-stack`; gỡ `@react-navigation/*`.
- `expo-media-library` chuyển sang `/legacy`.
- `tsc` 70, export iOS/Android đạt, prebuild thử đạt. `expo-doctor` chỉ còn cảnh báo Hermes (hết ở 57).
- **Xcode máy này là 26.2; từ SDK 56 build iOS cần ≥ 26.4** (theo ghi nhận của fr2).

### SDK 56 → 57: xong phần mã (13/12/2026), chưa chạy thử

- `expo@57`, `react-native@0.86.3`, `expo-router@57`, Reanimated 4.5.1. Không phải sửa mã.
- `tsc` 70, export iOS/Android đạt. `expo-doctor` chỉ còn cảnh báo phiên bản Xcode.

### SDK 57 → 58: phần mã xong, Android build được (13/12/2026), chưa chạy thử

- `expo@58.1.3`, `react@19.3.0`, `react-native@0.88.2`, `expo-router@58.1.0`, Maps 1.29.11.
- Tab bar tự viết: dùng `emitter` và `navigateToTab`.
- Kiểu ref mới (`ScrollViewInstance`, `TextInputInstance`) và vài lỗi kiểu khác. `tsc` 75: 1 lỗi import có sẵn ở `ReactTab`, còn lại là kiểu Gluestack và file ví dụ.
- Firebase 24.0.0 + patch AppDelegate của fr2. Google Maps chuyển sang config plugin. `app.config.js` đưa tên app về NFD. Bỏ ghim image Xcode 26.1 trong `eas.json` và `targetSdkVersion: 35`.
- `expo-doctor` 20/20, export iOS/Android đạt. Prebuild: có `SceneDelegate`, Firebase và Maps được chèn, quyền `READ_MEDIA_*` vẫn bị loại.
- Android: build debug x86_64 thành công.
- iOS **chưa biên dịch** (quyết định 13/12: chưa build lúc này). **Phải build ít nhất một lần trước khi phát hành** (EAS hoặc Xcode ≥ 26.4).

## 1. Hiện trạng

| Hạng mục | Hiện tại | Đích |
| --- | --- | --- |
| Expo / RN / React | 52 / 0.76.5 / 18.3.1 | 58 / 0.88.x / 19.x |
| Router / Reanimated / Maps | 4 / 3.16 / 1.18.0 | 58 / 4.x + Worklets / 1.29.x |
| NativeWind / Gluestack | 4.1.23 / các gói rời v0–v1 | xem mốc 53–54 |
| Firebase (app, analytics) | 22.2.0 | 24.x |
| Node | shell mặc định 18.20.8 | 24.15.0 (đã có trong nvm) |
| Xcode | 26.2 | ≥ 26.4 nếu build iOS tại máy, hoặc dùng EAS |
| Test tự động | không có | kiểm tra tay theo checklist ở mục 6 |

**Baseline 12/12/2026:** đã sửa lỗi cú pháp ở `api/auths/index.ts` (commit `29f91b7`). `expo export` iOS đạt (Node 20.20.2). `tsc --noEmit` còn 52 lỗi kiểu có sẵn; không để số này tăng khi nâng cấp.

## 2. Cách làm

| Cách | Được | Mất |
| --- | --- | --- |
| **A. Từng SDK 52→58, commit mỗi mốc (chọn)** | Lỗi khoanh được theo mốc; chạy được codemod của từng SDK | Nhiều lần cài đặt |
| B. Nhảy thẳng, lấy version từ `apps/user` của fr2 | Nhanh nếu suôn sẻ | Lỗi dồn một chỗ, khó biết do đâu |
| C. Tạo app SDK 58 mới rồi chuyển mã sang | Cấu hình sạch | Phải dựng lại NativeWind, Gluestack, cấu hình native; dễ sót |

Build native ở hai điểm: **54** (trước đợt đổi Router, media) và **58**. Các mốc khác chỉ kiểm tra JS.

## 3. Mốc 0: chuẩn bị

- [x] Sửa lỗi cú pháp `loginByPassword`.
- [x] `nvm use 24.15.0`; thêm `.nvmrc`, `engines` trong `package.json`. Giữ Yarn (`yarn.lock`).
- [x] Chạy `npx tsc --noEmit`, `yarn lint`, `npx expo-doctor`, `npx expo export --platform all`; ghi số lỗi làm baseline.
- [x] Khai báo các gói đang import nhờ dependency gián tiếp: `buffer`, `tailwind-merge` (ghim đúng 1.14.0). fr2 đã vỡ bundle vì `buffer`.
- [x] `ios/`, `android/` là thư mục sinh ra: so xem có sửa tay không; sau đó thêm `android/` vào `.gitignore`.
- [ ] Không đưa `.gitignore` đang sửa dở và hai file Google Services vào commit nâng cấp.
- [ ] Giữ lại một bản build SDK 52 để đối chiếu và thử cập nhật đè.

## 4. Các mốc

Mỗi mốc: `npx expo install expo@^NN --fix` → `npx expo-doctor` → `tsc` → `lint` → `export` → commit. Version do Expo CLI chọn, không chép tay từ fr2.

### 53 (React 19)
- [ ] `@types/react` 19; sửa lỗi kiểu do React 19. (Đã sửa lỗi ngoài Gluestack.)
- [x] Metro bật `package.json exports` mặc định: kiểm tra axios, Firebase, SVG transformer.
- [x] Xóa `patches/expo-dev-menu+6.0.18.patch` (gắn với bản cũ); chỉ làm lại nếu lỗi simulator còn.
- [ ] **Thử sớm Gluestack cũ trên React 19** (modal, actionsheet, toast, select, menu). Nếu hỏng, chuyển sang `@gluestack-ui/core` 3 như fr2 đã làm ở đợt SDK 54. Đây là phần khó ước lượng nhất: 39 thư mục trong `components/ui`.

### 54
- [x] Reanimated 4 + `react-native-worklets`; nâng NativeWind lên 4.2.x cho tương thích.
- [x] `expo-file-system`: chuyển import ở `utils/share.ts`, `components/gallery/index.ts` sang `expo-file-system/legacy`.
- [ ] Android edge-to-edge: rà header, tab bar, actionsheet, bàn phím (`softwareKeyboardLayoutMode: pan`).
- [x] `expo-av` → `expo-video` trong `components/gallery/Carousel.tsx` (`Video`, `VideoThumbnail`, trạng thái phát). Tham khảo `packages/shared/components/gallery/Carousel.tsx` của fr2.
- [x] Quyết định phần chia sẻ media (mục 5).
- [ ] **Development build iOS + Android, smoke test.** (Build đạt, chưa smoke test.)

### 55
- [x] Gỡ `expo-av`; bỏ `newArchEnabled` và cờ edge-to-edge không còn dùng.
- [x] Bỏ `expo-navigation-bar` nếu xác nhận không dùng (không thấy import trong mã app).

### 56
- [x] Chạy codemod `sdk-56-expo-router-react-navigation-replace`, rồi review tay: `app/_layout.tsx`, `app/(private)/_layout.tsx`, `app/(private)/(tabs)/_layout.tsx`, `components/commons/ScreenHeader.tsx` (đang deep import types), `BuildingMap`, `report`, `StaffDetail`, `UserDetail` (`useHeaderHeight`). Gỡ `@react-navigation/*`.
- [x] `expo-media-library`: API cũ **throw lúc chạy dù typecheck đạt** → dùng `expo-media-library/legacy`. Kiểm tra bản mới đã có `granularPermissions` chưa để bỏ patch, và xác nhận quyền trong manifest giữ như hiện tại.
- [x] TypeScript 6; `StyleSheet.absoluteFillObject` → `absoluteFill`.

### 57
- [x] fr2 không phải sửa mã; chỉ cài và kiểm tra.

### 58
- [x] Tab bar tự viết: props không còn `navigation`, dùng `emitter` + `navigateToTab` (**không sửa thì bấm tab sẽ crash**).
- [x] Strict TypeScript API: kiểu ref (`ScrollViewInstance`, `TextInputInstance`...), chú ý `otp-input`. Không dùng `any` để che.
- [x] `ios.config.googleMapsApiKey` → config plugin của `react-native-maps` (truyền cả hai key). Kiểm tra `export` web vì Maps 1.29 làm hỏng web ở fr2.
- [x] Firebase iOS: chép cách vá `patches/@react-native-firebase+app+24.0.0.patch` của fr2; thiếu nó thì `FirebaseApp.configure()` không được chèn mà chỉ cảnh báo.
- [x] Tên `Phòngtốt fW` có dấu: fr2 gặp EAS không tìm thấy target; áp `name.normalize('NFD')` (cần chuyển sang `app.config.js`).
- [x] `eas.json`: bỏ ghim image `macos-sequoia-15.6-xcode-26.1`.
- [ ] `expo-build-properties`: bỏ/nâng `targetSdkVersion: 35`. R8 bật mặc định: test bản release Android.
- [x] Bản đồ: nếu có `pointerEvents` đặt trực tiếp trên `MapView` thì chuyển ra `View` bọc ngoài (fr2 bị đơ bản đồ).
- [ ] **Development build + bản release/preview cả hai nền tảng.**

## 5. Chia sẻ nhiều ảnh/video

Hiện dùng `expo-sharing` 13 có patch riêng (`shareMultipleAsync`, iOS typed providers để gửi Zalo), patch này sẽ không áp được lên bản mới.

- **Đề xuất:** đổi sang `react-native-share` + chép patch `react-native-share+12.3.1` của fr2 (port từ chính patch của dự án này), chỉ sửa `utils/share.ts`.
- Phương án khác: port patch `expo-sharing` lên bản 58. Giữ nguyên API nhưng phải viết lại Kotlin/Swift.

Lưu ý: fr2 chưa ghi nhận đã test chia sẻ Zalo trên máy thật sau khi nâng.

## 6. Kiểm thử trên thiết bị (ở mốc 54 và 58)

- Đăng nhập OTP và mật khẩu, đăng xuất; cập nhật đè từ bản cũ vẫn giữ phiên.
- Bấm tab, header, back, deep link `myapp://`.
- Modal, actionsheet, toast, select, date input, OTP input, bàn phím, safe area, iPad.
- Bản đồ và marker, quyền vị trí cho phép/từ chối.
- Xem ảnh/video, chọn ảnh, lưu vào thư viện, chia sẻ sang Zalo (ảnh, video, lẫn lộn, hủy).
- Firebase: analytics có sự kiện trên cả iOS và Android.
- Cold start bản release, chế độ sáng/tối, splash.

## 7. Phát hành và điểm dừng

- Thay đổi native: cần binary mới, tăng `version`, `buildNumber`, `versionCode`. Phát hành nội bộ trước, rồi rollout từng đợt.
- Lỗi nặng: dừng rollout, build lại mã ổn định với số build mới.
- Dừng tại mốc để quyết định lại nếu: Gluestack không chạy trên React 19, Firebase/Maps không build được, hoặc mất phiên đăng nhập.

## Nguồn

- https://expo.dev/changelog/sdk-58
- https://expo.dev/blog/how-to-upgrade-to-sdk-58
- Mốc 53–57: theo ghi nhận thực tế của fr2 và hiểu biết chung; đọc changelog từng SDK khi tới mốc đó.
