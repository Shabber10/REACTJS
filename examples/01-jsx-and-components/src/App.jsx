function TopicCard({ title, level }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p>Level: <strong>{level}</strong></p>
    </article>
  );
}

export default function App() {
  const courseName = 'React JS Masterclass';

  return (
    <main>
      <h1>{courseName}</h1>
      <p>Rendering reusable UI blocks with JSX (no .map() needed yet):</p>
      <TopicCard title="JSX Syntax & Expressions" level="Beginner" />
      <TopicCard title="Functional Components" level="Beginner" />
      <TopicCard title="Semantic HTML in React" level="Beginner" />
    </main>
  );
}
