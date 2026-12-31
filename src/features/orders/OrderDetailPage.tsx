import { Link, useParams } from 'react-router-dom';

export function OrderDetailPage() {
  const { orderId } = useParams();

  return (
    <section aria-labelledby="order-title" style={{ padding: 20 }}>
      <h1 id="order-title">Detail pesanan</h1>
      <p>Pesanan: {orderId ?? 'Tidak diketahui'}</p>
      <p>Riwayat pesanan demo belum tersedia.</p>
      <Link to="/">Kembali ke beranda</Link>
    </section>
  );
}
