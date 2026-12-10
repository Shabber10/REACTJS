import type { CreateTaskInput, Task, UpdateTaskInput } from '../types/task';

const STORAGE_KEY = 'devpulse_pro_tasks_v1';

export const SEED_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Configure Vite production chunk splitting',
    description: 'Ensure lazy routes emit separate Rollup chunks.',
    status: 'done',
    priority: 'high',
    assignee: 'Asha',
    dueDate: '2026-12-12',
    updatedAt: '2026-12-08T10:00:00.000Z',
  },
  {
    id: 'task-2',
    title: 'Implement accessible Kanban keyboard controls',
    description: 'Add Move Left/Right buttons alongside pointer drag-and-drop.',
    status: 'review',
    priority: 'high',
    assignee: 'Sam',
    dueDate: '2026-12-14',
    updatedAt: '2026-12-08T11:30:00.000Z',
  },
  {
    id: 'task-3',
    title: 'Add TanStack Query optimistic rollback',
    description: 'Snapshot previous cache state in onMutate and restore on error.',
    status: 'in-progress',
    priority: 'medium',
    assignee: 'Elena',
    dueDate: '2026-12-16',
    updatedAt: '2026-12-08T12:15:00.000Z',
  },
  {
    id: 'task-4',
    title: 'Audit Lighthouse accessibility score',
    description: 'Verify color contrast, landmarks, and focus outlines.',
    status: 'backlog',
    priority: 'low',
    assignee: 'Leo',
    dueDate: '2026-12-18',
    updatedAt: '2026-12-08T13:00:00.000Z',
  },
];

function readStore(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_TASKS));
      return [...SEED_TASKS];
    }
    return JSON.parse(raw) as Task[];
  } catch {
    return [...SEED_TASKS];
  }
}

function writeStore(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

const delay = (ms = 80) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Isolated mock API service layer.
 * Replace these functions with real fetch() calls when connecting a backend.
 */
export const taskService = {
  async list(): Promise<Task[]> {
    await delay();
    return readStore();
  },

  async create(input: CreateTaskInput): Promise<Task> {
    await delay();
    const tasks = readStore();
    const created: Task = {
      ...input,
      id: `task-${Date.now()}`,
      updatedAt: new Date().toISOString(),
    };
    writeStore([created, ...tasks]);
    return created;
  },

  async update({ id, ...patch }: UpdateTaskInput): Promise<Task> {
    await delay();
    const tasks = readStore();
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error(`Task ${id} not found`);
    }
    const updated: Task = {
      ...tasks[index],
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    const next = [...tasks];
    next[index] = updated;
    writeStore(next);
    return updated;
  },

  async remove(id: string): Promise<void> {
    await delay();
    const tasks = readStore();
    writeStore(tasks.filter((t) => t.id !== id));
  },

  async resetDemo(): Promise<Task[]> {
    await delay();
    writeStore([...SEED_TASKS]);
    return [...SEED_TASKS];
  },
};
