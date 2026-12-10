import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useTasksQuery } from '../hooks/useTasks';
import { TASK_STATUS_COLUMNS } from '../types/task';

export default function DashboardPage() {
  const { data: tasks = [], isLoading, isError, error, refetch } = useTasksQuery();

  if (isLoading) return <p className="card">Loading dashboard telemetry...</p>;
  if (isError) {
    return (
      <section className="card" role="alert">
        <p className="error-text">Failed to load tasks: {error.message}</p>
        <button type="button" onClick={() => refetch()}>Retry</button>
      </section>
    );
  }

  const total = tasks.length;
  const doneCount = tasks.filter((t) => t.status === 'done').length;
  const inProgressCount = tasks.filter((t) => t.status === 'in-progress').length;
  const highPriorityCount = tasks.filter((t) => t.priority === 'high').length;
  const completionPct = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  const chartData = TASK_STATUS_COLUMNS.map((col) => ({
    name: col.label,
    count: tasks.filter((t) => t.status === col.id).length,
  }));

  return (
    <section aria-labelledby="dashboard-heading">
      <h1 id="dashboard-heading">Engineering Overview</h1>

      <div className="kpi-grid">
        <article className="card">
          <h3>Total Tasks</h3>
          <p data-testid="kpi-total"><strong>{total}</strong></p>
        </article>
        <article className="card">
          <h3>Completed</h3>
          <p data-testid="kpi-done"><strong>{doneCount}</strong></p>
        </article>
        <article className="card">
          <h3>In Progress</h3>
          <p><strong>{inProgressCount}</strong></p>
        </article>
        <article className="card">
          <h3>High Priority</h3>
          <p><strong>{highPriorityCount}</strong></p>
        </article>
      </div>

      <section className="card" style={{ marginBottom: '1.5rem' }}>
        <h2>Sprint Progress: {completionPct}%</h2>
        <progress value={completionPct} max={100} style={{ width: '100%', height: '16px' }} />
      </section>

      <section className="card" style={{ marginBottom: '1.5rem' }}>
        <h2>Tasks by Status</h2>
        <div style={{ width: '100%', height: 240 }}>
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#0284c7" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="card">
        <h2>Recent Activity</h2>
        {tasks.length === 0 ? (
          <p>No tasks yet. Create one on the Kanban Board.</p>
        ) : (
          <ul>
            {tasks.slice(0, 5).map((task) => (
              <li key={task.id}>
                <strong>{task.title}</strong> — {task.status} ({task.assignee})
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}
