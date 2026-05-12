"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Calculator() {
  const [x, setX] = useState(10);
  const [y, setY] = useState(5);

  // Fungsi yang dimigrasi dari function.java
  const tambah = (a, b) => a + b;
  const kuadrat = (val) => val * val;

  // Logika yang dimigrasi dari Main.java
  const hasilPenjumlahan = tambah(x, y);
  const hasilPerkalian = x * y;
  const apakahSama = x === y;
  const apakahLebihBesar = x > y;
  const kuadratX = kuadrat(x);
  const kuadratY = kuadrat(y);

  return (
    <main className="container">
      <div className="glass-panel" style={{ marginTop: '3rem' }}>
        <Link href="/" className="back-link">
          &larr; Kembali ke Dashboard
        </Link>

        <h1 className="title">Mini Kalkulator Variabel</h1>
        <p className="subtitle">Berdasarkan logika dari <code>Main.java</code> & <code>function.java</code></p>

        <div className="calc-grid">
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#fff' }}>Input Variabel</h3>
            <div className="input-group">
              <label>Nilai X:</label>
              <input 
                type="number" 
                className="input" 
                value={x}
                onChange={(e) => setX(Number(e.target.value))}
              />
            </div>
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label>Nilai Y:</label>
              <input 
                type="number" 
                className="input" 
                value={y}
                onChange={(e) => setY(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#fff' }}>Hasil Operasi</h3>
            <ul className="result-list">
              <li className="result-item">
                <span className="result-label">Penjumlahan (x + y):</span>
                <span className="result-value">{hasilPenjumlahan}</span>
              </li>
              <li className="result-item">
                <span className="result-label">Perkalian (x * y):</span>
                <span className="result-value">{hasilPerkalian}</span>
              </li>
              <li className="result-item">
                <span className="result-label">Apakah x == y?</span>
                <span className="result-value" style={{ color: apakahSama ? '#10b981' : '#ef4444' }}>
                  {apakahSama ? 'True' : 'False'}
                </span>
              </li>
              <li className="result-item">
                <span className="result-label">Apakah x &gt; y?</span>
                <span className="result-value" style={{ color: apakahLebihBesar ? '#10b981' : '#ef4444' }}>
                  {apakahLebihBesar ? 'True' : 'False'}
                </span>
              </li>
              <li className="result-item">
                <span className="result-label">Kuadrat (x):</span>
                <span className="result-value">{kuadratX}</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </main>
  );
}
