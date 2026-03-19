export const Badge = ({ priority }: { priority: string }) => (
  <span className={`badge badge-${priority.toLowerCase()}`}>{priority}</span>
);
