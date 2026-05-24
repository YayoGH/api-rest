import type { Category } from '../types';
import { apiFetch } from './api';

interface DataResponse<T> {
  data: T;
}

export function getCategories(token: string) {
  return apiFetch<DataResponse<Category[]>>('/categories', { token });
}

export function createCategory(token: string, name: string) {
  return apiFetch<DataResponse<Category>>('/categories', {
    method: 'POST',
    token,
    body: JSON.stringify({ name })
  });
}

export function updateCategory(token: string, id: string, name: string) {
  return apiFetch<DataResponse<Category>>(`/categories/${id}`, {
    method: 'PUT',
    token,
    body: JSON.stringify({ name })
  });
}

export function deleteCategory(token: string, id: string) {
  return apiFetch<void>(`/categories/${id}`, {
    method: 'DELETE',
    token
  });
}
