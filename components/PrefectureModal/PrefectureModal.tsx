'use client';

import { useRouter } from 'next/navigation';
import { PREFECTURES, type PrefectureStatus } from '@/data/prefectures';
import styles from './PrefectureModal.module.css';
import PrefectureList from '@/components/PrefectureList/PrefectureList';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  visited: PrefectureStatus;
  mode: 'visited' | 'unvisited';
};

// 地方ごとの都道府県コード
const REGIONS = [
  { name: '北海道・東北', codes: [1, 2, 3, 4, 5, 6, 7] },
  { name: '関東', codes: [8, 9, 10, 11, 12, 13, 14] },
  { name: '中部', codes: [15, 16, 17, 18, 19, 20, 21, 22, 23] },
  { name: '近畿', codes: [24, 25, 26, 27, 28, 29, 30] },
  { name: '中国', codes: [31, 32, 33, 34, 35] },
  { name: '四国', codes: [36, 37, 38, 39] },
  { name: '九州・沖縄', codes: [40, 41, 42, 43, 44, 45, 46, 47] },
];

export default function PrefectureModal({ isOpen, onClose, visited, mode }: Props) {
  const router = useRouter();

  if (!isOpen) return null;

  // 訪問済み・未訪問の県を振り分ける
  const filteredPrefectures = PREFECTURES.filter((prefecture) => {
    return mode === 'visited' ? visited[prefecture.name] : !visited[prefecture.name];
  });

  // 県名を押したときの処理
  const handleSelect = (code: number) => {
    onClose();

    if (mode === 'visited') {
      router.push(`/visited/${code}`);
    } else {
      router.push(`/unvisited/${code}`);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(event) => event.stopPropagation()}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="閉じる">
          ×
        </button>

        <h2>{mode === 'visited' ? '訪問済みの県' : '未訪問の県'}</h2>

        <PrefectureList visited={visited} mode={mode} onSelect={onClose} />
      </div>
    </div>
  );
}
