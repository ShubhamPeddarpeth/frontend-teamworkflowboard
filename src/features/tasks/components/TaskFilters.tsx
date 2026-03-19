type Props = {
  searchTerm: string;
  onSearchChange: (v: string) => void;
  priorityFilter: string;
  onPriorityChange: (v: string) => void;
  sortBy: string;
  onSortChange: (v: any) => void;
};

const TaskFilters = ({
  searchTerm,
  onSearchChange,
  priorityFilter,
  onPriorityChange,
  sortBy,
  onSortChange,
}: Props) => {
  return (
    <div className="filters-bar">
      <input
        className="input"
        placeholder="Search by title or description..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        className="input"
        value={priorityFilter}
        onChange={(e) => onPriorityChange(e.target.value)}
      >
        <option value="">All Priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select
        className="input"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="updatedAt">Last Updated</option>
        <option value="createdAt">Created Date</option>
        <option value="priority">Priority</option>
      </select>
    </div>
  );
};

export default TaskFilters;
