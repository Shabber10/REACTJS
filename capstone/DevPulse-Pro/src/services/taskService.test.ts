import { describe, expect, it } from 'vitest';
import { SEED_TASKS, taskService } from './taskService';

describe('taskService (mock localStorage API)', () => {
  it('seeds initial tasks on first list call', async () => {
    const tasks = await taskService.list();
    expect(tasks).toHaveLength(SEED_TASKS.length);
  });

  it('creates, updates, and removes a task', async () => {
    const created = await taskService.create({
      title: 'Write integration tests',
      description: 'Cover Kanban board actions',
      status: 'backlog',
      priority: 'high',
      assignee: 'Asha',
      dueDate: '2026-12-22',
    });

    expect(created.id).toBeTruthy();

    const updated = await taskService.update({ id: created.id, status: 'done' });
    expect(updated.status).toBe('done');

    await taskService.remove(created.id);
    const listAfter = await taskService.list();
    expect(listAfter.some((t) => t.id === created.id)).toBe(false);
  });
});
