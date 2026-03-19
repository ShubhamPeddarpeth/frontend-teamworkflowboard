import { useState } from 'react';
import { TaskBoard } from './features/tasks/components/TaskBoard';
import TaskFilters from './features/tasks/components/TaskFilters';
import { TaskFormModal } from './features/tasks/components/TaskFormModal';
import type { Task } from './features/tasks/components/types';

const App = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [priorityFilter, setPriorityFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'updatedAt' | 'createdAt' | 'priority'>(
    'updatedAt'
  );

  // CREATE / UPDATE
  const handleSaveTask = (task: Task) => {
    setTasks((prev) => {
      const exists = prev.find((t) => t.id === task.id);
      if (exists) {
        return prev.map((t) => (t.id === task.id ? task : t));
      }
      return [...prev, task];
    });

    setModalOpen(false);
    setEditingTask(null);
  };

  // DELETE
  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // FILTER
  const filtered = tasks.filter((task) => {
    const matchPriority = !priorityFilter || task.priority === priorityFilter;

    const matchSearch =
      !searchTerm ||
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchPriority && matchSearch;
  });

  // SORT
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'priority') {
      return a.priority.localeCompare(b.priority);
    }
    return new Date(b[sortBy]).getTime() - new Date(a[sortBy]).getTime();
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Team Workflow Board</h1>
        <button className="btn-primary" onClick={() => setModalOpen(true)}>
          + New Task
        </button>
      </header>

      <TaskFilters
        priorityFilter={priorityFilter}
        searchTerm={searchTerm}
        sortBy={sortBy}
        onPriorityChange={setPriorityFilter}
        onSearchChange={setSearchTerm}
        onSortChange={setSortBy}
      />

      <TaskBoard
        tasks={sorted}
        onEdit={(task) => {
          setEditingTask(task);
          setModalOpen(true);
        }}
        onDelete={handleDelete}
      />

      {modalOpen && (
        <TaskFormModal
          task={editingTask}
          onClose={() => {
            setModalOpen(false);
            setEditingTask(null);
          }}
          onSave={handleSaveTask}
        />
      )}
    </div>
  );
};

export default App;
