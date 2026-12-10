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
  const topics = [
    { id: 1, title: 'JSX Syntax & Expressions', level: 'Beginner' },
    { id: 2, title: 'Functional Components', level: 'Beginner' },
    { id: 3, title: 'Semantic HTML in React', level: 'Beginner' },
  ];

  return (
    <main>
      <h1>{courseName}</h1>
      <p>Rendering reusable UI blocks with JSX:</p>
      {topics.map((topic) => (
        <TopicCard key={topic.id} title={topic.title} level={topic.level} />
      ))}
    </main>
  );
}
