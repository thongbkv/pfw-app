import * as ImagePicker from "expo-image-picker";
import { doUpload } from "./base";

export const uploadMedia = (file: ImagePicker.ImagePickerAsset | ImagePicker.ImagePickerAsset[]) => {
  const files = Array.isArray(file) ? file : [file];
  // return Promise.resolve({Urls: files.map(f => ({
  //   Url: f.uri
  // }))})

  return doUpload("Media/UploadMedias", files.map(file => ({
    uri: file.uri,
    type: file.mimeType,
    name: file.uri.split("/").pop(),
  })))
};
