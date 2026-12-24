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
            <Image src="/logo.svg" alt="TabiNote" width={130} height={40} />
          </Link>
        </h1>

        <HamburgerMenu />
      </header>
    </>
  );
}
