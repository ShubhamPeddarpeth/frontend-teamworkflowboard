import type { Task } from './types';
import { TaskCard } from './TaskCard';

type Props = {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
};

export const TaskBoard = ({ tasks, onEdit, onDelete }: Props) => {
  const columns: Task['status'][] = ['Backlog', 'In Progress', 'Done'];

  return (
    <div className="board">
      {columns.map((status) => (
        <div key={status} className="column">
          <h3>{status}</h3>

          {tasks.filter((t) => t.status === status).length === 0 ? (
            <p className="empty">No tasks</p>
          ) : (
            tasks
              .filter((t) => t.status === status)
              .map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={() => onEdit(task)}
                  onDelete={() => onDelete(task.id)}
                />
              ))
          )}
        </div>
      ))}
    </div>
  );
};
