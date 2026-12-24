import styles from './not-found.module.css';
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p>お探しのページが見つかりません。</p>
        <Image className={styles.notfoundImg} src="/notfound.webp" alt="404" width={250} height={250} />
      </main>
    </div>
  );
}
