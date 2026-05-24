import type { AuthResponse } from '../types';
import { apiFetch } from './api';

export function registerRequest(input: { name: string; email: string; password: string }) {
  return apiFetch<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(input)
  });
}

export function loginRequest(input: { email: string; password: string }) {
  return apiFetch<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(input)
  });
}
