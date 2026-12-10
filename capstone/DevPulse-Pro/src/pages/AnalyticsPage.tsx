import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useTasksQuery } from '../hooks/useTasks';

const WEEKLY_VELOCITY = [
  { week: 'W1', completed: 4 },
  { week: 'W2', completed: 7 },
  { week: 'W3', completed: 6 },
  { week: 'W4', completed: 9 },
];

export default function AnalyticsPage() {
  const { data: tasks = [], isLoading } = useTasksQuery();

  if (isLoading) return <p className="card">Loading analytics...</p>;

  const workloadByAssignee = Object.entries(
    tasks.reduce<Record<string, number>>((acc, task) => {
      acc[task.assignee] = (acc[task.assignee] ?? 0) + 1;
      return acc;
    }, {})
  );

  return (
    <section aria-labelledby="analytics-heading">
      <h1 id="analytics-heading">Sprint Analytics</h1>

      <section className="card" style={{ marginBottom: '1.5rem' }}>
        <h2>Weekly Completion Trend (Sample Velocity)</h2>
        <div style={{ width: '100%', height: 240 }}>
          <ResponsiveContainer>
            <AreaChart data={WEEKLY_VELOCITY}>
              <XAxis dataKey="week" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Area type="monotone" dataKey="completed" stroke="#0284c7" fill="#bae6fd" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="card">
        <h2>Workload by Assignee</h2>
        {workloadByAssignee.length === 0 ? (
          <p>No active tasks.</p>
        ) : (
          <ul>
            {workloadByAssignee.map(([name, count]) => (
              <li key={name}>
                <strong>{name}</strong>: {count} task(s)
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}
