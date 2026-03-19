export type TaskPriority = 'Low' | 'Medium' | 'High';
export type TaskStatus = 'Backlog' | 'In Progress' | 'Done';

export type Task = {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  assignee: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};
