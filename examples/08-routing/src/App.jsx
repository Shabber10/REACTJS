import {
  createBrowserRouter,
  Link,
  NavLink,
  Outlet,
  RouterProvider,
  useParams,
} from 'react-router-dom';

function RootLayout() {
  return (
    <main>
      <header className="row" style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/lessons">Lessons</NavLink>
      </header>
      <Outlet />
    </main>
  );
}

function HomePage() {
  return (
    <section className="card">
      <h1>React Router v6+</h1>
      <p>Navigate to <Link to="/lessons">Lessons</Link> to inspect dynamic routes.</p>
    </section>
  );
}

function LessonsPage() {
  const items = ['jsx', 'hooks', 'routing'];
  return (
    <section className="card">
      <h2>Lessons</h2>
      <ul>
        {items.map((id) => (
          <li key={id}>
            <Link to={`/lessons/${id}`}>Open {id}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function LessonDetail() {
  const { id } = useParams();
  return (
    <section className="card">
      <h2>Lesson: {id}</h2>
      <Link to="/lessons">Back to Lessons</Link>
    </section>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'lessons', element: <LessonsPage /> },
      { path: 'lessons/:id', element: <LessonDetail /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
