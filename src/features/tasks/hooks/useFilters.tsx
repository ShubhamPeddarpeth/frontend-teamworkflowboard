import { useState } from 'react';

export const useFilters = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sortBy, setSortBy] = useState<'updatedAt' | 'createdAt' | 'priority'>(
    'updatedAt'
  );

  return {
    searchTerm,
    priorityFilter,
    sortBy,
    setSearchTerm,
    setPriorityFilter,
    setSortBy,
  };
};
