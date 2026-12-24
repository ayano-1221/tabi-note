'use client';

import { useRouter } from 'next/navigation';
import styles from './BackButton.module.css';
import Image from 'next/image';

export default function BackButton() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <button type="button" className={styles.backButton} onClick={handleBack} aria-label="前のページに戻る">
      <Image src="/arrow-right.svg" alt="TabiNote" width={40} height={40} />
    </button>
  );
}
