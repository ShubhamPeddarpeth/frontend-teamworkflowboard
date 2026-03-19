import type { Task } from './types';
import { TaskCard } from './TaskCard';

export function TaskColumn({
  status,
  tasks,
  onEdit,
}: {
  status: Task['status'];
  tasks: Task[];
  onEdit: (task: Task) => void;
}) {
  return (
    <div className="column">
      <h3>{status}</h3>
      {tasks.length === 0 && <p>No tasks</p>}
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEdit} />
      ))}
    </div>
  );
}
