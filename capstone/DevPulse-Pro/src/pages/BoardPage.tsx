import { useState, type FormEvent } from 'react';
import {
  useCreateTaskMutation,
  useDeleteTaskMutation,
  useTasksQuery,
  useUpdateTaskMutation,
} from '../hooks/useTasks';
import { useUiStore } from '../store/useUiStore';
import {
  TASK_STATUS_COLUMNS,
  type Task,
  type TaskPriority,
  type TaskStatus,
} from '../types/task';

export default function BoardPage() {
  const { data: tasks = [], isLoading, isError, error } = useTasksQuery();
  const createTask = useCreateTaskMutation();
  const updateTask = useUpdateTaskMutation();
  const deleteTask = useDeleteTaskMutation();

  const searchQuery = useUiStore((s) => s.searchQuery);
  const priorityFilter = useUiStore((s) => s.priorityFilter);
  const setSearchQuery = useUiStore((s) => s.setSearchQuery);
  const setPriorityFilter = useUiStore((s) => s.setPriorityFilter);

  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('Asha');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [formError, setFormError] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (trimmed.length < 3) {
      setFormError('Task title must be at least 3 characters.');
      return;
    }
    setFormError('');
    createTask.mutate({
      title: trimmed,
      description: 'Created from Kanban Board',
      status: 'backlog',
      priority,
      assignee: assignee.trim() || 'Unassigned',
      dueDate: '2026-12-20',
    });
    setTitle('');
  };

  const moveTask = (task: Task, direction: -1 | 1) => {
    const idx = TASK_STATUS_COLUMNS.findIndex((c) => c.id === task.status);
    const nextCol = TASK_STATUS_COLUMNS[idx + direction];
    if (!nextCol) return;
    updateTask.mutate({ id: task.id, status: nextCol.id });
  };

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  const saveEdit = (id: string) => {
    const trimmed = editTitle.trim();
    if (trimmed.length < 3) return;
    updateTask.mutate({ id, title: trimmed });
    setEditingId(null);
  };

  const filteredTasks = tasks.filter((t) => {
    const matchesQuery = t.title.toLowerCase().includes(searchQuery.trim().toLowerCase());
    const matchesPriority = priorityFilter === 'all' || t.priority === priorityFilter;
    return matchesQuery && matchesPriority;
  });

  if (isLoading) return <p className="card">Loading Kanban board...</p>;
  if (isError) return <p className="card error-text">Error: {error.message}</p>;

  return (
    <section aria-labelledby="board-heading">
      <h1 id="board-heading">Kanban Board</h1>

      <form onSubmit={handleCreate} className="card row" noValidate style={{ marginBottom: '1rem' }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task title..."
          aria-label="New task title"
        />
        <input
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          placeholder="Assignee"
          aria-label="Assignee"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as TaskPriority)}
          aria-label="New task priority"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" disabled={createTask.isPending}>
          Add Task
        </button>
        {formError && <p className="error-text" role="alert">{formError}</p>}
      </form>

      <div className="card row" style={{ marginBottom: '1rem' }}>
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tasks..."
          aria-label="Search tasks"
        />
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value as 'all' | TaskPriority)}
          aria-label="Filter by priority"
        >
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="kanban-grid">
        {TASK_STATUS_COLUMNS.map((col, colIndex) => {
          const colTasks = filteredTasks.filter((t) => t.status === col.id);
          return (
            <section
              key={col.id}
              className="kanban-column"
              aria-label={`${col.label} column`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                const droppedId = e.dataTransfer.getData('text/plain');
                if (droppedId) {
                  updateTask.mutate({ id: droppedId, status: col.id as TaskStatus });
                }
              }}
            >
              <h2>
                {col.label} ({colTasks.length})
              </h2>

              {colTasks.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No tasks</p>
              ) : (
                colTasks.map((task) => (
                  <article
                    key={task.id}
                    className="task-card"
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', task.id)}
                  >
                    {editingId === task.id ? (
                      <div className="row">
                        <input
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          aria-label="Edit task title"
                        />
                        <button type="button" onClick={() => saveEdit(task.id)}>
                          Save
                        </button>
                        <button type="button" className="secondary" onClick={() => setEditingId(null)}>
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="row" style={{ justifyContent: 'space-between' }}>
                          <strong>{task.title}</strong>
                          <span className="badge">{task.priority}</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.35rem 0' }}>
                          {task.assignee} • Due {task.dueDate}
                        </p>
                        <div className="row">
                          <button
                            type="button"
                            className="secondary"
                            disabled={colIndex === 0}
                            onClick={() => moveTask(task, -1)}
                            aria-label={`Move ${task.title} left`}
                          >
                            ◀
                          </button>
                          <button
                            type="button"
                            className="secondary"
                            disabled={colIndex === TASK_STATUS_COLUMNS.length - 1}
                            onClick={() => moveTask(task, 1)}
                            aria-label={`Move ${task.title} right`}
                          >
                            ▶
                          </button>
                          <button type="button" className="secondary" onClick={() => startEdit(task)}>
                            Edit
                          </button>
                          <button
                            type="button"
                            className="danger"
                            onClick={() => deleteTask.mutate(task.id)}
                            aria-label={`Delete ${task.title}`}
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </article>
                ))
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
}
