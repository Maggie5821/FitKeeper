export type ApiResult<T> = {
  code: number;
  message: string;
  data: T;
};

export type ApiMode = 'mock' | 'real';

export type ApiError = {
  code: number;
  message: string;
};
