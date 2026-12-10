import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TaskPriority } from '../types/task';

interface UiState {
  theme: 'light' | 'dark';
  searchQuery: string;
  priorityFilter: 'all' | TaskPriority;
  toggleTheme: () => void;
  setSearchQuery: (query: string) => void;
  setPriorityFilter: (priority: 'all' | TaskPriority) => void;
  resetFilters: () => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: 'light',
      searchQuery: '',
      priorityFilter: 'all',
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setPriorityFilter: (priorityFilter) => set({ priorityFilter }),
      resetFilters: () => set({ searchQuery: '', priorityFilter: 'all' }),
    }),
    {
      name: 'devpulse-ui-preferences',
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);
