import Link from "next/link";
import styles from "./page.module.css"; // pakai CSS yang sama

export default function About() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Tentang Saya 🧑‍💻</h1>
      <p className={styles.subtitle}>Ini adalah halaman About</p>

      <Link href="/pages">
        <button className={styles.button}>Kembali ke Home</button>
      </Link>
    </div>
  );
}
