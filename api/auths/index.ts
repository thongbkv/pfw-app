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

export const sendOTP = async (phone: string, type: number) => {
  return Promise.resolve({
    code: null,
    IsSuccess: true,
    message: "",
    Token: null,
  });
};

// export const sendOTP = async (phone: string, type: number) => {
//   return ssoApi.post(`User/SendOTP`, {
//     Mobile: phone,
//     TypeId: type,
//   });
// };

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

export const confirmLoginOTP = (
  phone: string,
  otpCode: string
): Promise<any> => Promise.resolve(
  {
    "Token": "token",
    "IsSuccess": true,
    "Message": "Đăng nhập thành công",
    "ErrorCode": null
  }
);

export const loginByPassword = (
  userName: string,
  password: string
): Promise<any> => {
  return Promise.resolve(
    {
      "Token": "token",
      "IsSuccess": true,
      "Message": "Đăng nhập thành công",
      "ErrorCode": null
    }
  );
};
