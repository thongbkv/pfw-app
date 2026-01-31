import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { router } from 'expo-router';

const checkUnauthenticated = (response: any) => {
  if (response.status === 401) {
    router.replace('/login-otp');
  }
}

type RequestOptions = {
  params?: Record<string, string | number>;
  headers?: Record<string, string>;
  body?: any;
};

type ApiError = {
  code: string;
  message: string
}

type ApiResponse = {
  data?: {},
  meta?: {}
}

class ApiHandler {
  private axiosInstance: AxiosInstance;
  private token: string | null = null;

  constructor(baseUrl: string) {
    this.axiosInstance = axios.create({
      baseURL: baseUrl,
      timeout: 120000,
    });

    this.axiosInstance.interceptors.request.use(
      (config) => {
        if (this.token) {
          config.headers.Authorization = `Bearer ${this.token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    this.axiosInstance.interceptors.response.use(
      (response) => {
        if (response.data?.IsSuccess === false) {
          return Promise.reject(response)
        }
        return response
      },
      (error) => {
        checkUnauthenticated(error);
        
        let message = error.message || 'Có lỗi xảy ra';
        let code = 'common';

        if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
          message = 'Hết thời gian chờ, vui lòng thử lại';
          code = 'TIMEOUT';
        } else if (error.response?.status === 401) {
          message = 'Phiên đăng nhập hết hạn';
          code = 'UNAUTHORIZED';
        } else if (error.response?.data) {
          code = error.response.data.ErrorCode || 'common';
          message = error.response.data.Message || 'Có lỗi xảy ra';
        }

        console.log('API Error:', message, error);

        return Promise.reject({
          code,
          message
        });
      }
    );
  }

  setToken(token: string) {
    this.token = token;
  }

  clearToken() {
    this.token = null;
  }

  async request<T>(method: 'GET' | 'POST' | 'PUT' | 'DELETE', url: string, options?: RequestOptions): Promise<T> {
    const { params, headers, body } = options || {};
    const config: AxiosRequestConfig = {
      method,
      url,
      params,
      headers,
      data: body,
    };
    console.log('Request: ', config.url, JSON.stringify(config), 'Search params string:', config.params?.toString())

    return this.axiosInstance.request<T>(config).then((response: any) => {
      if (response.data?.IsSuccess === false) {
        return Promise.reject(response)
      }
      return response.data
    }).catch(error => {
      return Promise.reject({
        code: error.code || error.data?.ErrorCode || 'common',
        message: error.message || error.data?.Message || 'Có lỗi xảy ra'
      })
    });
  }

  get<T>(url: string, params?: Record<string, string | number>): Promise<T> {
    return this.request<T>('GET', url, { params });
  }

  post<T>(url: string, body?: any, headers?: any): Promise<T> {
    return this.request<T>('POST', url, { body, headers });
  }

  put<T>(url: string, body?: any): Promise<T> {
    return this.request<T>('PUT', url, { body });
  }

  delete<T>(url: string): Promise<T> {
    return this.request<T>('DELETE', url);
  }

  async uploadFile<T>(
    url: string,
    files: { uri: string; name: string; type: string }[],
    additionalData?: Record<string, string | number>
  ): Promise<T> {
    const formData = new FormData();
    files.forEach(file => {
      // @ts-ignore
      formData.append('files', file);
    })
    if (additionalData) {
      Object.keys(additionalData).forEach((key) => {
        formData.append(key, String(additionalData[key]));
      });
    }

    const response: AxiosResponse<T> = await this.axiosInstance.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  }
}

export const ssoApi = new ApiHandler('https://pfw.phongtot.com');
export const mainApi = new ApiHandler('https://pfw.phongtot.com');

export const clearSession = () => {
  ssoApi.clearToken();
  mainApi.clearToken();
}

export const assignSession = (token: string) => {
  ssoApi.setToken(token);
  mainApi.setToken(token);
}
