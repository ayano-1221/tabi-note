import styles from './Header.module.css';
import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <>
      <header className={styles.header}>
        <h1>
          <Link href="/">
            <Image src="/logo.svg" alt="TabiNote" width={180} height={50} />
          </Link>
        </h1>

        <Link href="" className={styles.btn}>
          記録する
        </Link>
      </header>
    </>
  );
}
