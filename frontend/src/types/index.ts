export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export type TaskStatus = 'pendiente' | 'en proceso' | 'completada';

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface Category {
  id: string;
  userId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  userId: string;
  categoryId: string | null;
  categoryName: string | null;
  title: string;
  description: string | null;
  status: TaskStatus;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TaskPayload {
  title: string;
  description: string | null;
  status: TaskStatus;
  dueDate: string | null;
  categoryId: string | null;
}
