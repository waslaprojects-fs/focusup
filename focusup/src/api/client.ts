import type { AppState, Task, User } from '../types';

const API_ROOT = import.meta.env.VITE_API_URL ?? '';
const BASE = `${API_ROOT}/api`;

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const api = {
  getState: () => request<AppState>('/state'),
  onboard: (data: { name: string; grade: string; studentType: string }) =>
    request<AppState>('/onboard', { method: 'POST', body: JSON.stringify(data) }),
  updateUser: (data: Partial<User>) =>
    request<User>('/user', { method: 'PUT', body: JSON.stringify(data) }),
  getTasks: () => request<Task[]>('/tasks'),
  createTask: (task: Partial<Task>) =>
    request<Task>('/tasks', { method: 'POST', body: JSON.stringify(task) }),
  updateTask: (id: string, data: Partial<Task>) =>
    request<Task>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteTask: (id: string) =>
    request<{ ok: boolean }>(`/tasks/${id}`, { method: 'DELETE' }),
  completeSession: (taskId: string, durationMinutes: number) =>
    request<{ session: unknown; user: User; aiFeedback: string }>('/sessions/complete', {
      method: 'POST',
      body: JSON.stringify({ taskId, durationMinutes }),
    }),
  reset: () => request<AppState>('/reset', { method: 'POST' }),
};
