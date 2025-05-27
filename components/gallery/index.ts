import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import { Alert } from 'react-native';

const downloadMedias = async (urls: string | string[]) => {
  const result = [];

  const urlArray = Array.isArray(urls) ? urls : [urls];

  for (let index = 0; index < urlArray.length; index++) {
    const url = urlArray[index];
    const fileUri = FileSystem.documentDirectory + (url.split('/').pop() as string);
    const { uri } = await FileSystem.downloadAsync(url, fileUri);

    result.push(uri)
  }

  return result;
};

const savemMediasToGallery = async (mediaUris: string | string[]) => {
  const { status } = await MediaLibrary.requestPermissionsAsync(true, []);
  if (status !== 'granted') {
    Alert.alert('Thông báo', 'Cần quyền lưu trữ để lưu hình ảnh.');
    return;
  }

  try {
    const uris = Array.isArray(mediaUris) ? mediaUris : [mediaUris]
    for (let index = 0; index < uris.length; index++) {
      const uri = uris[index];
      await MediaLibrary.createAssetAsync(uri);
    }
    Alert.alert('Thành công', 'Hình ảnh đã được lưu vào thư viện!');
  } catch (error) {
    console.error('Lỗi khi lưu ảnh:', error);
    Alert.alert('Lỗi', 'Không thể lưu hình ảnh.');
  }
};

export const saveImages = async (urls: string | string[]) => savemMediasToGallery(await downloadMedias(urls))