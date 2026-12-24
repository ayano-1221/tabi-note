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
      <button type="button" className={styles.menuButton} onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </button>

      {isOpen && (
        <div className={styles.overlay}>
          <div className={styles.menu}>
            <button type="button" className={styles.close} onClick={() => setIsOpen(false)} aria-label="閉じる">
              ×
            </button>

            <Link href="/record" className={styles.recordButton} onClick={() => setIsOpen(false)}>
              記録する
            </Link>

            <div className={styles.tabs}>
              <PrefectureButton label="訪問済み" onClick={() => setMode('visited')} />

              <PrefectureButton label="未訪問" onClick={() => setMode('unvisited')} />
            </div>

            {isLoaded && (
              <div className={styles.prefectureList}>
                <PrefectureList visited={visited} mode={mode} onSelect={() => setIsOpen(false)} />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
