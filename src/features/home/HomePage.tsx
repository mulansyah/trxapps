import styles from './Page.module.css';

export function HomePage() {
  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>TRXApps</p>
      <h1>Discover</h1>
      <p className={styles.description}>Temukan produk pilihan dalam satu tempat.</p>
      <div className={styles.placeholder}>Katalog produk akan diintegrasikan pada fase berikutnya.</div>
    </section>
  );
}
