import { Link, useParams } from 'react-router-dom';

export function ProductDetailPage() {
  const { productId } = useParams();

  return (
    <section aria-labelledby="product-title" style={{ padding: 20 }}>
      <h1 id="product-title">Detail produk</h1>
      <p>Produk: {productId ?? 'Tidak diketahui'}</p>
      <p>Detail produk akan diimplementasikan setelah fondasi aplikasi stabil.</p>
      <Link to="/">Kembali ke beranda</Link>
    </section>
  );
}
