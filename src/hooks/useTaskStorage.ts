import type { Task } from '../features/tasks/components/types';

const KEY = 'workflow-board';
const VERSION = 2;

export function useTaskStorage(setToast?: (m: string) => void) {
  const loadTasks = (): Task[] => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return [];
      const data = JSON.parse(raw);

      if (data.version === 1) {
        const migrated = data.tasks.map((t: any) => ({
          ...t,
          description: '',
          tags: [],
          updatedAt: t.createdAt
        }));
        localStorage.setItem(KEY, JSON.stringify({ version: 2, tasks: migrated }));
        setToast?.('Data migrated');
        return migrated;
      }

      return data.tasks;
    } catch {
      return [];
    }
  };

  const saveTasks = (tasks: Task[]) => {
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, tasks }));
  };

  return { loadTasks, saveTasks };
}
