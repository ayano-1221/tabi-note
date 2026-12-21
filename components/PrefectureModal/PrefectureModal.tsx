'use client';

import { useRouter } from 'next/navigation';
import { PREFECTURES, type PrefectureStatus } from '@/data/prefectures';
import styles from './PrefectureModal.module.css';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  visited: PrefectureStatus;
  mode: 'visited' | 'unvisited';
};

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

        <ul className={styles.list}>
          {filteredPrefectures.map((prefecture) => (
            <li key={prefecture.code}>
              <button type="button" onClick={() => handleSelect(prefecture.code)}>
                {prefecture.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
