import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p>お探しのページが見つかりません。</p>
      </main>
    </div>
  );
}
