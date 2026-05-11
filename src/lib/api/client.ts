/**
 * API client setup
 * @module lib/api/client
 *
 * Configured axios instance with interceptors and error handling.
 * Uses base URL from environment configuration.
 */

import axios, { type AxiosError, type AxiosInstance, type AxiosRequestConfig } from 'axios';

import type { ApiError, RequestConfig } from './types';

/**
 * Base API URL from environment
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api';

/**
 * Default request timeout in milliseconds
 */
const DEFAULT_TIMEOUT = 10000;

/**
 * Create configured axios instance
 */
export const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: API_BASE_URL,
    timeout: DEFAULT_TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor for auth and common headers
  client.interceptors.request.use(
    (config) => {
      // Add auth token if available
      const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

      if (token && config.headers) {
        // eslint-disable-next-line no-param-reassign
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error: AxiosError) => Promise.reject(error)
  );

  // Response interceptor for error handling
  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiError>) => {
      const apiError: ApiError = {
        code: error.response?.data?.code ?? 'UNKNOWN_ERROR',
        message: error.response?.data?.message ?? error.message,
        details: error.response?.data?.details,
      };

      return Promise.reject(apiError);
    }
  );

  return client;
};

/**
 * Singleton API client instance
 */
export const apiClient = createApiClient();

/**
 * Generic GET request
 *
 * @param {string} url - Endpoint URL
 * @param {RequestConfig} config - Optional request config
 * @returns {Promise<T>} Response data
 */
export const get = async <T,>(url: string, config?: RequestConfig): Promise<T> => {
  const axiosConfig: AxiosRequestConfig = {
    params: config?.params,
    timeout: config?.timeout,
    headers: config?.headers,
  };

  const response = await apiClient.get<T>(url, axiosConfig);
  return response.data;
};

/**
 * Generic POST request
 *
 * @param {string} url - Endpoint URL
 * @param {unknown} data - Request body
 * @param {RequestConfig} config - Optional request config
 * @returns {Promise<T>} Response data
 */
export const post = async <T,>(url: string, data: unknown, config?: RequestConfig): Promise<T> => {
  const axiosConfig: AxiosRequestConfig = {
    timeout: config?.timeout,
    headers: config?.headers,
  };

  const response = await apiClient.post<T>(url, data, axiosConfig);
  return response.data;
};

/**
 * Generic PUT request
 *
 * @param {string} url - Endpoint URL
 * @param {unknown} data - Request body
 * @param {RequestConfig} config - Optional request config
 * @returns {Promise<T>} Response data
 */
export const put = async <T,>(url: string, data: unknown, config?: RequestConfig): Promise<T> => {
  const axiosConfig: AxiosRequestConfig = {
    timeout: config?.timeout,
    headers: config?.headers,
  };

  const response = await apiClient.put<T>(url, data, axiosConfig);
  return response.data;
};

/**
 * Generic PATCH request
 *
 * @param {string} url - Endpoint URL
 * @param {unknown} data - Request body
 * @param {RequestConfig} config - Optional request config
 * @returns {Promise<T>} Response data
 */
export const patch = async <T,>(url: string, data: unknown, config?: RequestConfig): Promise<T> => {
  const axiosConfig: AxiosRequestConfig = {
    timeout: config?.timeout,
    headers: config?.headers,
  };

  const response = await apiClient.patch<T>(url, data, axiosConfig);
  return response.data;
};

/**
 * Generic DELETE request
 *
 * @param {string} url - Endpoint URL
 * @param {RequestConfig} config - Optional request config
 * @returns {Promise<T>} Response data
 */
export const del = async <T,>(url: string, config?: RequestConfig): Promise<T> => {
  const axiosConfig: AxiosRequestConfig = {
    params: config?.params,
    timeout: config?.timeout,
    headers: config?.headers,
  };

  const response = await apiClient.delete<T>(url, axiosConfig);
  return response.data;
};
