import { useState } from 'react';
import Auth from './Auth';
import Movies from './Movies';

export default function App() {
  const [token, setToken] = useState('');
  const [username, setUsername] = useState('');

  if (!token) {
    return (
      <Auth
        onLogin={(t, u) => {
          setToken(t);
          setUsername(u);
        }}
      />
    );
  }

  return (
    <Movies
      token={token}
      username={username}
      onLogout={() => {
        setToken('');
        setUsername('');
      }}
    />
  );
}
