'use client';

import styles from './page.module.css';
import PrefectureButton from '@/components/PrefectureButton/PrefectureButton';
import JapanMap from '@/components/JapanMap/JapanMap';
import { useEffect, useState } from 'react';

import { PREFECTURES, type PrefectureStatus } from '@/data/prefectures';

import type { VisitRecords } from '@/data/visitRecords';
import { loadVisitRecords } from '@/lib/visitedStorage';
import PrefectureModal from '@/components/PrefectureModal/PrefectureModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'visited' | 'unvisited'>('visited');
  const [records, setRecords] = useState<VisitRecords>({});
  const [isLoaded, setIsLoaded] = useState(false);

  const handleOpenModal = (mode: 'visited' | 'unvisited') => {
    setModalMode(mode);
    setIsModalOpen(true);
  };

  // 保存されている訪問記録を読み込む
  useEffect(() => {
    setRecords(loadVisitRecords());
    setIsLoaded(true);
  }, []);

  // 訪問記録がある県だけ true にする
  const visited = Object.fromEntries(
    PREFECTURES.map((prefecture) => [prefecture.name, Boolean(records[prefecture.code])]),
  ) as PrefectureStatus;

  // 地図をクリックしても訪問状況は変更しない
  const handleClick = (code: string) => {
    // 訪問記録の登録は記録入力ページで行う
  };

  return (
    <>
      <main className={styles.main}>
        <section className={styles.progress}>
          <p>制覇率</p>
          <p>{Object.values(visited).filter(Boolean).length}</p>
          <p>/ 47</p>
        </section>

        <div className={styles.map}>
          <JapanMap visited={visited} isLoaded={isLoaded} />
        </div>

        <div className={styles.btnGroup}>
          <PrefectureButton label="訪問済みの県" onClick={() => handleOpenModal('visited')} />

          <PrefectureButton label="未訪問の県" onClick={() => handleOpenModal('unvisited')} />
        </div>
      </main>

      <PrefectureModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} visited={visited} mode={modalMode} />
    </>
  );
}
