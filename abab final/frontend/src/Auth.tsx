import { useState } from 'react';
import { apiPost } from './api';

export default function Auth({ onLogin }: { onLogin: (token: string, username: string) => void }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit() {
    setError('');
//banku lygio saugumas (nemeluoju)
    if (username.length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }
     if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    try {
      if (isRegister) {
        await apiPost('/auth/register', { username, password });
      }
      const data = await apiPost('/auth/login', { username, password });
      onLogin(data.token, data.username);
    } catch (e: any) {
      setError(e.message);
    }
  }

    return (
    <div className="container">
      <div className="card">
        <h1>{isRegister ? 'Create account' : 'Log in'}</h1>

        {error && <div className="error">{error}</div>}

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
         <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {isRegister ? 'Register' : 'Log in'}
        </button>

        <p>
          {isRegister ? 'Already have an account? ' : "Don't have an account? "}
          <button className="link" onClick={() => { setIsRegister(!isRegister); setError(''); }}>
            {isRegister ? 'Log in' : 'Register'}
          </button>
        </p>
       </div>
    </div>
  );
}
