import { useState, useEffect } from 'react';

export interface SavedFilter {
  id: string;
  name: string;
  query: string;
  status?: string[];
  priority?: string[];
  assigneeId?: string;
  categoryId?: string;
  createdAt: string;
}

const STORAGE_KEY = 'nelium-saved-filters';

export function useSavedFilters() {
  const [savedFilters, setSavedFilters] = useState<SavedFilter[]>([]);

  // Load saved filters from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSavedFilters(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load saved filters:', error);
    }
  }, []);

  // Save filters to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedFilters));
    } catch (error) {
      console.error('Failed to save filters:', error);
    }
  }, [savedFilters]);

  const addFilter = (filter: Omit<SavedFilter, 'id' | 'createdAt'>) => {
    const newFilter: SavedFilter = {
      ...filter,
      id: `filter-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setSavedFilters(prev => [...prev, newFilter]);
    return newFilter;
  };

  const updateFilter = (id: string, updates: Partial<SavedFilter>) => {
    setSavedFilters(prev => 
      prev.map(filter => 
        filter.id === id ? { ...filter, ...updates } : filter
      )
    );
  };

  const deleteFilter = (id: string) => {
    setSavedFilters(prev => prev.filter(filter => filter.id !== id));
  };

  const getFilter = (id: string) => {
    return savedFilters.find(filter => filter.id === id);
  };

  return {
    savedFilters,
    addFilter,
    updateFilter,
    deleteFilter,
    getFilter
  };
}
