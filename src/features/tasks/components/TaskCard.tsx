import type { Task } from './types';

type Props = {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
};

export const TaskCard = ({ task, onEdit, onDelete }: Props) => {
  return (
    <div className="task-card">
      <span className={`badge ${task.priority.toLowerCase()}`}>
        {task.priority}
      </span>

      <h4>{task.title}</h4>
      <p>{task.description || 'No description'}</p>

      <div className="task-actions">
        <button onClick={onEdit}>Edit</button>
        <button className="danger" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
};
