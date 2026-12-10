import { useResetDemoMutation } from '../hooks/useTasks';
import { useUiStore } from '../store/useUiStore';

export default function SettingsPage() {
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const resetDemo = useResetDemoMutation();

  return (
    <section aria-labelledby="settings-heading">
      <h1 id="settings-heading">Workspace Settings</h1>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <h2>Appearance</h2>
        <p>Current theme: <strong>{theme}</strong></p>
        <button type="button" onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <h2>Demo Data</h2>
        <p>
          API Mode: <code>{import.meta.env.VITE_API_MODE || 'mock'}</code> (localStorage-backed mock service).
        </p>
        <button
          type="button"
          className="secondary"
          disabled={resetDemo.isPending}
          onClick={() => resetDemo.mutate()}
        >
          {resetDemo.isPending ? 'Resetting...' : 'Reset Demo Tasks'}
        </button>
      </div>
    </section>
  );
}
