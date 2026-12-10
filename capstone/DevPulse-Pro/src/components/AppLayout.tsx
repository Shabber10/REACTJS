import { Component, Suspense, useEffect, type ReactNode } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useUiStore } from '../store/useUiStore';

interface ErrorBoundaryState {
  hasError: boolean;
}

class RouteErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="card" role="alert">
          <h2>Something went wrong</h2>
          <button type="button" onClick={() => this.setState({ hasError: false })}>
            Try again
          </button>
        </section>
      );
    }
    return this.props.children;
  }
}

export function AppLayout() {
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="row">
          <strong>⚡ {import.meta.env.VITE_APP_NAME || 'DevPulse Pro'}</strong>
          <nav className="nav-links" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Overview
            </NavLink>
            <NavLink to="/board" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Kanban Board
            </NavLink>
            <NavLink to="/analytics" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Analytics
            </NavLink>
            <NavLink to="/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Settings
            </NavLink>
          </nav>
        </div>
        <button type="button" className="secondary" onClick={toggleTheme}>
          Theme: {theme === 'light' ? 'Light' : 'Dark'}
        </button>
      </header>

      <main className="main-content">
        <RouteErrorBoundary>
          <Suspense fallback={<p className="card">Loading view...</p>}>
            <Outlet />
          </Suspense>
        </RouteErrorBoundary>
      </main>
    </div>
  );
}
