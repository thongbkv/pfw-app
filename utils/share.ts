import * as FileSystem from "expo-file-system/legacy";
import { Alert, Platform, TurboModuleRegistry } from "react-native";

export async function shareMediaList(
  uris: string[],
  options?: {
    mediaOptions?: SharingOptions;
    onDownloadDone?: () => void;
  }
) {
  const downloadedUris: string[] = [];
  const useTypedMediaProviders = Platform.OS === "ios";

  try {
    // Import khi cần: bản app không có RNShare (Expo Go, bản cũ) vẫn mở được màn hình.
    const nativeShare = TurboModuleRegistry.get("RNShare") as {
      getConstants?: () => { typedMediaProvidersVersion?: number };
    } | null;
    if (!nativeShare || (useTypedMediaProviders &&
        (nativeShare.getConstants?.().typedMediaProvidersVersion ?? 0) < 2)) {
      throw new Error("Vui lòng cập nhật ứng dụng để chia sẻ ảnh/video.");
    }
    const { default: Share } = await import("react-native-share");
    if (!uris.length) throw new Error("Không có ảnh/video để chia sẻ");
    // Wait for every download before cleanup, including when one download fails.
    const results = await Promise.allSettled(
      uris.map(async (uri, index) => {
        if (uri.startsWith("http://") || uri.startsWith("https://")) {
          const fileName = `media_${Date.now()}_${index}_${uri
            .split("/")
            .pop()}`;
          const localUri = `${FileSystem.cacheDirectory}${fileName}`;
          downloadedUris.push(localUri);
          const downloadRes = await FileSystem.downloadAsync(uri, localUri);
          if (downloadRes.status === 200) {
            const contentType = Object.entries(downloadRes.headers || {}).find(
              ([key]) => key.toLowerCase() === "content-type"
            )?.[1] || downloadRes.mimeType || "";
            const extension = mediaExtension(uri, contentType);
            let sharedUri = downloadRes.uri;
            if (useTypedMediaProviders && extension) {
              sharedUri = `${FileSystem.cacheDirectory}share_${Date.now()}_${index}.${extension}`;
              downloadedUris.push(sharedUri);
              await FileSystem.copyAsync({ from: downloadRes.uri, to: sharedUri });
            }
            return sharedUri;
          }
          throw new Error(`Download failed (${downloadRes.status}), item ${index + 1}`);
        } else if (uri.startsWith("file://")) {
          const info = await FileSystem.getInfoAsync(uri);
          if (info.exists && info.isDirectory === false) {
            return uri;
          }
          throw new Error(`File not found, item ${index + 1}`);
        }
        throw new Error(`Unsupported URI scheme, item ${index + 1}`);
      })
    );

    const validUris = results.map((result) => {
      if (result.status === "rejected") throw result.reason;
      return result.value;
    });
    options?.onDownloadDone?.();

    await Share.open({
      urls: validUris,
      title: options?.mediaOptions?.dialogTitle,
      type: options?.mediaOptions?.mimeType || determineMixedMimeType(validUris),
      failOnCancel: false,
      ...(useTypedMediaProviders ? { useTypedMediaProviders: true } : {}),
    });
  } catch (error: any) {
    Alert.alert("Error", `Failed to share: ${error.message}`);
    options?.onDownloadDone?.();
  } finally {
    // Android có thể trả về trước khi app nhận đọc xong file, nên để hệ điều hành tự dọn cache.
    await Promise.all(
      (Platform.OS === "ios" ? downloadedUris : []).map(async (localUri) => {
        try {
          await FileSystem.deleteAsync(localUri, { idempotent: true });
        } catch (error) {
          console.warn("Failed to delete temporary sharing file");
        }
      })
    );
  }
}

const imageExtensions = [
  "jpg",
  "jpeg",
  "png",
  "gif",
  "bmp",
  "tiff",
  "tif",
  "webp",
  "heif",
  "heic",
];

const videoExtensions = [
  "mp4",
  "mov",
  "avi",
  "wmv",
  "mkv",
  "flv",
  "webm",
  "3gp",
  "m4v",
];

function determineMixedMimeType(uris: string[]): string {
  const extensions = uris.map((uri) => uri.split(".").pop()?.toLowerCase());
  const hasVideo = extensions.some((ext) =>
    videoExtensions.includes(ext || "")
  );
  const hasImage = extensions.some((ext) =>
    imageExtensions.includes(ext || "")
  );
  if (hasVideo) return "video/*";
  if (hasImage) return "image/*";
  return "*/*";
}

export interface SharingOptions {
  mimeType?: string;
  dialogTitle?: string;
  UTI?: string;
}

// The declared media Content-Type takes precedence; no byte conversion is done.
function mediaExtension(uri: string, contentType = ""): string | undefined {
  const types: Record<string, string> = {
    "image/jpeg": "jpg", "image/png": "png", "image/gif": "gif",
    "image/webp": "webp", "image/heic": "heic", "image/heif": "heif",
    "image/tiff": "tiff", "image/bmp": "bmp", "image/avif": "avif",
    "video/mp4": "mp4", "video/quicktime": "mov", "video/x-m4v": "m4v",
    "video/webm": "webm", "video/3gpp": "3gp",
  };
  const declared = types[contentType.split(";")[0].trim().toLowerCase()];
  if (declared) return declared;
  const path = uri.split(/[?#]/)[0];
  let name = path.substring(path.lastIndexOf("/") + 1);
  try { name = decodeURIComponent(name); } catch { /* Use undecoded name. */ }
  const extension = name.includes(".") ? name.split(".").pop()?.toLowerCase() : undefined;
  return extension && [...imageExtensions, ...videoExtensions, "avif"].includes(extension)
    ? extension : undefined;
}
