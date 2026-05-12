import Link from 'next/link';

export default function Home() {
  return (
    <main className="container">
      <div className="glass-panel" style={{ marginTop: '5rem' }}>
        <h1 className="title">Java to Web</h1>
        <p className="subtitle">
          Migrating basic Java console applications into a premium modern web application using Next.js.
        </p>

        <div className="nav-grid">
          <Link href="/password" className="nav-card glass-panel" style={{ padding: '1.5rem' }}>
            <h2>Password Checker</h2>
            <p>Migrasi dari <code>IF.java</code>: Mengecek password dengan validasi kondisi if/else sederhana.</p>
          </Link>
          
          <Link href="/calculator" className="nav-card glass-panel" style={{ padding: '1.5rem' }}>
            <h2>Mini Calculator</h2>
            <p>Migrasi dari <code>Main.java</code> & <code>function.java</code>: Melakukan operasi matematika.</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
