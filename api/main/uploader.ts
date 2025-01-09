import * as ImagePicker from "expo-image-picker";
// import { doUpload } from "./base";

export const uploadMedia = (file: ImagePicker.ImagePickerAsset) => {
  return Promise.resolve({Urls: [{
    Url: 'https://picsum.photos/id/237/200/300'
  }]})
  // return doUpload("Media/UploadMedias", {
  //   uri: file.uri,
  //   type: file.mimeType,
  //   name: file.uri.split("/").pop(),
  // });
};
