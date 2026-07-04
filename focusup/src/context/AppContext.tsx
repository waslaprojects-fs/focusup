import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { api } from '../api/client';
import type { AppState, Task } from '../types';

interface AppContextValue {
  state: AppState | null;
  loading: boolean;
  refresh: () => Promise<void>;
  onboard: (name: string, grade: string, studentType: string) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  completeSession: (taskId: string, minutes: number) => Promise<string>;
  addTask: (task: Partial<Task>) => Promise<void>;
  resetDemo: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await api.getState();
      setState(data);
    } catch {
      /* server may be starting */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 5000);
    return () => clearInterval(interval);
  }, [refresh]);

  const onboard = async (name: string, grade: string, studentType: string) => {
    const data = await api.onboard({ name, grade, studentType });
    setState(data);
  };

  const toggleTask = async (id: string) => {
    if (!state) return;
    const task = state.tasks.find((t) => t.id === id);
    if (!task) return;
    await api.updateTask(id, { completed: !task.completed });
    await refresh();
  };

  const completeSession = async (taskId: string, minutes: number) => {
    const result = await api.completeSession(taskId, minutes);
    await refresh();
    return result.aiFeedback;
  };

  const addTask = async (task: Partial<Task>) => {
    await api.createTask(task);
    await refresh();
  };

  const resetDemo = async () => {
    const data = await api.reset();
    setState(data);
  };

  return (
    <AppContext.Provider
      value={{ state, loading, refresh, onboard, toggleTask, completeSession, addTask, resetDemo }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
