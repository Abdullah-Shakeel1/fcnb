/**
 * API layer exports
 * @module lib/api
 */

export { apiClient, createApiClient, del, get, patch, post, put } from './client';
export type {
  ApiError,
  ApiResponse,
  HttpMethod,
  PaginatedResponse,
  PaginationParams,
  RequestConfig,
} from './types';
