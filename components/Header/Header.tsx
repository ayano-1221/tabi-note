import styles from './Header.module.css';
import Image from 'next/image';
import Link from 'next/link';
import BackButton from '../BackButton/BackButton';
import HamburgerMenu from '../HamburgerMenu/HamburgerMenu';

export default function Header() {
  return (
    <>
      <header className={styles.header}>
        <BackButton />
        <h1>
          <Link href="/">
            <div className={styles.logo}>
              <Image src="/logo.svg" alt="TabiNote" width={130} height={40} />
            </div>
          </Link>
        </h1>
      </header>
      <HamburgerMenu />
    </>
  );
}
