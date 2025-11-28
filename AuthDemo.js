import React, { useState, useEffect } from 'react';
export default function AuthDemo(){
  const [name, setName] = useState('');
  const [user, setUser] = useState(()=> localStorage.getItem('user') || '');
  useEffect(()=>{ if(user) localStorage.setItem('user', user); else localStorage.removeItem('user'); }, [user]);
  function login(e){ e.preventDefault(); if(name.trim()){ setUser(name.trim()); setName(''); } }
  function logout(){ setUser(''); }
  return (
    <div className="card">
      <h3>Simple Auth (simulated)</h3>
      {user ? (
        <div>
          <p>Logged in as: <strong>{user}</strong></p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <form onSubmit={login}>
          <input placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
          <button type="submit">Login</button>
        </form>
      )}
    </div>
  );
}
