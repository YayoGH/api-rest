import type { Task, TaskPayload } from '../types';
import { apiFetch } from './api';

interface DataResponse<T> {
  data: T;
}

export function getTasks(token: string) {
  return apiFetch<DataResponse<Task[]>>('/tasks', { token });
}

export function createTask(token: string, payload: TaskPayload) {
  return apiFetch<DataResponse<Task>>('/tasks', {
    method: 'POST',
    token,
    body: JSON.stringify(payload)
  });
}

export function updateTask(token: string, id: string, payload: TaskPayload) {
  return apiFetch<DataResponse<Task>>(`/tasks/${id}`, {
    method: 'PUT',
    token,
    body: JSON.stringify(payload)
  });
}

export function deleteTask(token: string, id: string) {
  return apiFetch<void>(`/tasks/${id}`, {
    method: 'DELETE',
    token
  });
}
