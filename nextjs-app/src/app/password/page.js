"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function PasswordChecker() {
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState(null);

  const validPassword = "password";

  const handleCheck = (e) => {
    e.preventDefault();
    if (password === validPassword) {
      setStatus('success');
    } else {
      setStatus('error');
    }
  };

  return (
    <main className="container">
      <div className="glass-panel" style={{ marginTop: '3rem' }}>
        <Link href="/" className="back-link">
          &larr; Kembali ke Dashboard
        </Link>
        
        <h1 className="title">Pengecekan Password</h1>
        <p className="subtitle">Berdasarkan logika dari file <code>IF.java</code></p>

        <form onSubmit={handleCheck}>
          <div className="input-group">
            <label htmlFor="password">Enter password:</label>
            <input 
              type="password" 
              id="password"
              className="input" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ketik password rahasia..."
            />
          </div>
          <button type="submit" className="btn">
            Cek Password
          </button>
        </form>

        {status === 'success' && (
          <div className="result-box success">
            <h3>✅ Selamat datang bos!</h3>
            <p style={{ marginTop: '0.5rem', color: '#94a3b8' }}>Terimakasih sudah menggunakan aplikasi kami</p>
          </div>
        )}

        {status === 'error' && (
          <div className="result-box error">
            <h3>❌ Password Salah, coba lagi!</h3>
            <p style={{ marginTop: '0.5rem', color: '#94a3b8' }}>Terimakasih sudah menggunakan aplikasi kami</p>
          </div>
        )}
      </div>
    </main>
  );
}
