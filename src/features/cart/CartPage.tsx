import { Link } from 'react-router-dom';

export function CartPage() {
  return (
    <section aria-labelledby="cart-title" style={{ padding: 20 }}>
      <h1 id="cart-title">Keranjang</h1>
      <p>Keranjang akan diimplementasikan pada fase fitur berikutnya.</p>
      <Link to="/">Kembali ke beranda</Link>
    </section>
  );
}
