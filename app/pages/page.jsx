import Link from "next/link";
import styles from "./page.module.css";
import { link } from "fs";
export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Halo 👋</h1>
      <p className={styles.subtitle}>Selamat datang di website saya!</p>
      <Link href="/about">
      <button className={styles.button}>Mulai Sekarang</button>
      </Link>
    </div>
  );
}     
