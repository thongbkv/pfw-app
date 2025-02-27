import { Buffer } from "buffer";
import { ssoApi } from "../apiHandler";

const OTP_TYPES = {
  UPDATE_PHONE: 4,
  COMMON: 3,
};

export const USER = {
  IS_NEW: "1",
};

export const commonErrorCodes = ['system' , 'common'];

// export const sendOTP = async (phone: string, type: number) => {
//   return Promise.resolve({
//     code: null,
//     IsSuccess: true,
//     message: "",
//     Token: null,
//   });
// };

export const sendOTP = async (phone: string, type: number) => {
  return ssoApi.post(`User/SendOTP`, {
    Mobile: phone,
    TypeId: type,
  });
};

export const confirmOTP = async (
  phone: string,
  type: number,
  otpCode: string
) => {
  return ssoApi.post(`User/ConfirmOTP`, {
    Mobile: phone,
    TypeId: type,
    NumberOTP: otpCode,
  });
};

export const sendLoginOTP = (phone: string): Promise<any> =>
  sendOTP(phone, OTP_TYPES.COMMON);

export const sendUpdatePhoneOTP = (phone: string): Promise<any> =>
  sendOTP(phone, OTP_TYPES.UPDATE_PHONE);

export const sendForgotPasswordOTP = (phone: string): Promise<any> =>
  sendOTP(phone, OTP_TYPES.COMMON);

export const confirmLoginOTP = (
  phone: string,
  otpCode: string
): Promise<any> => confirmOTP(phone, OTP_TYPES.COMMON, otpCode);

export const confirmUpdatePhoneOTP = (
  phone: string,
  otpCode: string
): Promise<any> => confirmOTP(phone, OTP_TYPES.UPDATE_PHONE, otpCode);

export const loginByPassword = (
  userName: string,
  password: string
): Promise<any> => {
  return ssoApi.post(`User/Login`, {
    Username: userName,
    Password: password,
  });
};

export const decodeToken = (token: string) =>
  JSON.parse(Buffer.from(token.split(".")[1], "base64").toString());

export const updateUser = (data: any): Promise<any> => {
  return ssoApi.post(`User/UpdateUser`, data);
};

export const updatePassword = (data: any): Promise<any> => {
  return ssoApi.post(`User/ChangePassword`, data);
};

export const checkPhoneExist = (phone: string): Promise<any> => {
  return ssoApi.get(`User/PrepareChangeMobile`, {mobile: phone});
};