import { Link } from 'react-router-dom';

export function CheckoutPage() {
  return (
    <section aria-labelledby="checkout-title" style={{ padding: 20 }}>
      <h1 id="checkout-title">Checkout</h1>
      <p>Checkout pada TRXApps bersifat simulasi dan belum diaktifkan.</p>
      <Link to="/cart">Kembali ke keranjang</Link>
    </section>
  );
}
