import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamat yang dibuka tidak tersedia.</p>
      <Link to="/">Kembali ke beranda</Link>
    </main>
  );
}
