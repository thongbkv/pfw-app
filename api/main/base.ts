import { mainApi } from "../apiHandler";

const BASE_URL = 'pfw.phongtot.com';
const schemes = "https";

export const doGet = async (api: string, params?: any) => {
  const url = `${schemes}://${BASE_URL}/${api}`;
  
  return mainApi.get(url, params);
};

export const doPost = async (api: string, data?: any) => {
  return mainApi.post(`${schemes}://${BASE_URL}/${api}`, data);
};

export const doPut = async (api: string, data?: any) => {
  return mainApi.put(`${schemes}://${BASE_URL}/${api}`, data);
};

export const doDelete = async (api: string, id?: number) => {
  let url = `${schemes}://${BASE_URL}/${api}`
  if (id) {
    url += `?id=${id}`
  }
  return mainApi.delete(url);
};

export const doUpload = async (api: string, data?: any) => {
  return mainApi.uploadFile(`${schemes}://${BASE_URL}/${api}`, data);
};

export const serializeParamsObject = (params?: {[key: string]: any}) => {
  const serializedParams = new URLSearchParams();
  if (params) {
    Object.keys(params).forEach(key => {
      const value = params[key];
      if (Array.isArray(value)) {
        value.forEach((item: any) => {
          serializedParams.append(key, item);
        })
      } else if (value === 0 || value) {
        serializedParams.append(key, value);
      }
    })
  }

  return serializedParams;
}