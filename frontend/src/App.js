import React, { useState } from 'react';

function App() {
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [message, setMessage] = useState('');

  const BACKEND_URL = 'http://localhost:5000/api/auth';

  // Register
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${BACKEND_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: registerEmail, password: registerPassword })
      });
      const data = await res.json();
      if(res.ok) {
        setMessage(`Registered successfully: ${data.user.email}`);
      } else {
        setMessage(`Registration error: ${data.error}`);
      }
    } catch(err) {
      console.error(err);
      setMessage('Registration failed');
    }
  };

  // Login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${BACKEND_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      });
      const data = await res.json();
      if(res.ok) {
        setMessage(`Logged in! Token: ${data.token}`);
        // Optionally store the token
        localStorage.setItem('token', data.token);
      } else {
        setMessage(`Login error: ${data.error}`);
      }
    } catch(err) {
      console.error(err);
      setMessage('Login failed');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>MetriCope Auth Test</h1>

      <div style={{ marginBottom: 40 }}>
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
          <input
            type="email"
            placeholder="Email"
            value={registerEmail}
            onChange={e => setRegisterEmail(e.target.value)}
            required
          /><br /><br />
          <input
            type="password"
            placeholder="Password"
            value={registerPassword}
            onChange={e => setRegisterPassword(e.target.value)}
            required
          /><br /><br />
          <button type="submit">Register</button>
        </form>
      </div>

      <div style={{ marginBottom: 40 }}>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={loginEmail}
            onChange={e => setLoginEmail(e.target.value)}
            required
          /><br /><br />
          <input
            type="password"
            placeholder="Password"
            value={loginPassword}
            onChange={e => setLoginPassword(e.target.value)}
            required
          /><br /><br />
          <button type="submit">Login</button>
        </form>
      </div>

      {message && <p>{message}</p>}
    </div>
  );
}

export default App;
