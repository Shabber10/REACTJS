# Solution: Form Validation

[Back to Exercise](../07-form-validation.md)

## Reference Solution

```jsx
import { useState } from 'react';

export default function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!email.includes('@')) next.email = 'Valid email required';
    if (password.trim().length < 8) next.password = 'Minimum 8 characters';
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };
  return (
    <form onSubmit={handleSubmit} noValidate>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
      {errors.email && <p role="alert">{errors.email}</p>}
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} aria-label="Password" />
      {errors.password && <p role="alert">{errors.password}</p>}
      <button type="submit">Register</button>
      {submitted && <p>Registration valid!</p>}
    </form>
  );
}
```

## Explanation
Collecting all errors in a `next` object lets both fields show validation feedback at once.
