import axios, { AxiosError, type AxiosInstance } from 'axios';
import { STORAGE_KEYS } from '@/constants/storage';
import type { ApiError, ApiResult } from '@/types/api';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';

export const request: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
});

request.interceptors.request.use((config) => {
  const token = window.localStorage.getItem(STORAGE_KEYS.authToken);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

request.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResult<unknown>>) => {
    const apiError: ApiError = {
      code: error.response?.data.code ?? error.response?.status ?? 500,
      message: error.response?.data.message ?? error.message ?? '请求失败',
    };

    return Promise.reject(apiError);
  },
);
