import * as ExpoSharing from "expo-sharing";
import * as FileSystem from "expo-file-system";
import { Alert } from "react-native";

export async function shareMediaList(
  uris: string[],
  options?: {
    mediaOptions?: SharingOptions;
    onDownloadDone?: () => void;
  }
) {
  const downloadedUris: string[] = [];

  try {
    const validUris = await Promise.all(
      uris.map(async (uri, index) => {
        if (uri.startsWith("http://") || uri.startsWith("https://")) {
          const fileName = `media_${Date.now()}_${index}_${uri
            .split("/")
            .pop()}`;
          const localUri = `${FileSystem.cacheDirectory}${fileName}`;
          const downloadRes = await FileSystem.downloadAsync(uri, localUri);
          if (downloadRes.status === 200) {
            downloadedUris.push(localUri);
            return downloadRes.uri;
          }
          throw new Error(`Failed to download ${uri}`);
        } else if (uri.startsWith("file://")) {
          const info = await FileSystem.getInfoAsync(uri);
          if (info.exists && info.isDirectory === false) {
            return uri;
          }
          throw new Error(`File not found: ${uri}`);
        }
        throw new Error(`Unsupported URI scheme: ${uri}`);
      })
    );

    options?.onDownloadDone?.();

    await ExpoSharing.shareMultipleAsync(validUris, {
      ...(options?.mediaOptions || {}),
      mimeType:
        options?.mediaOptions?.mimeType || determineMixedMimeType(validUris),
    });
  } catch (error: any) {
    Alert.alert("Error", `Failed to share: ${error.message}`);
    options?.onDownloadDone?.();
  } finally {
    await Promise.all(
      downloadedUris.map(async (localUri) => {
        try {
          await FileSystem.deleteAsync(localUri);
        } catch (error) {
          console.warn(`Failed to delete ${localUri}: ${error}`);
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
