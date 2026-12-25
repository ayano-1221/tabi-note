'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './HamburgerMenu.module.css';

import { PREFECTURES, type PrefectureStatus } from '@/data/prefectures';
import type { VisitRecords } from '@/data/visitRecords';
import { loadVisitRecords } from '@/lib/visitedStorage';

import PrefectureList from '@/components/PrefectureList/PrefectureList';
import PrefectureButton from '@/components/PrefectureButton/PrefectureButton';

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'visited' | 'unvisited'>('visited');
  const [records, setRecords] = useState<VisitRecords>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setRecords(loadVisitRecords());
    setIsLoaded(true);
  }, []);

  const visited = Object.fromEntries(
    PREFECTURES.map((prefecture) => [prefecture.name, Boolean(records[prefecture.code])]),
  ) as PrefectureStatus;

  return (
    <>
      <button
        type="button"
        className={`${styles.menuButton} ${isOpen ? styles.menuButtonOpen : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`${styles.menu} ${isOpen ? styles.menuOpen : ''}`}>
        <Link href="/record" className={styles.recordButton} onClick={() => setIsOpen(false)}>
          記録する
        </Link>

        <div className={styles.tabs}>
          <button
            type="button"
            className={mode === 'visited' ? styles.activeTab : styles.tab}
            onClick={() => setMode('visited')}
          >
            訪問済み
          </button>

          <button
            type="button"
            className={mode === 'unvisited' ? styles.activeTab : styles.tab}
            onClick={() => setMode('unvisited')}
          >
            未訪問
          </button>
        </div>

        {isLoaded && (
          <div className={styles.prefectureList}>
            <PrefectureList visited={visited} mode={mode} onSelect={() => setIsOpen(false)} />
          </div>
        )}
      </div>
    </>
  );
}
