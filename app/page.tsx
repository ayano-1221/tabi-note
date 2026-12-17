import styles from './page.module.css';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <>
      <main className={styles.main}>
        <section className={styles.progress}>
          <p>達成率</p>
          <p>0 / 47</p>
        </section>

        <nav className={styles.prefectureNav}>
          <button>訪問済みの県</button>
          <button>未訪問の県</button>
        </nav>
      </main>
    </>
  );
}
