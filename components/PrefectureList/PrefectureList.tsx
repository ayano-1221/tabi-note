'use client';

import { useRouter } from 'next/navigation';
import { PREFECTURES, type PrefectureStatus } from '@/data/prefectures';
import styles from './PrefectureList.module.css';

type Props = {
  visited: PrefectureStatus;
  mode: 'visited' | 'unvisited';
  onSelect?: () => void;
};

const REGIONS = [
  { name: '北海道・東北', codes: [1, 2, 3, 4, 5, 6, 7] },
  { name: '関東', codes: [8, 9, 10, 11, 12, 13, 14] },
  { name: '中部', codes: [15, 16, 17, 18, 19, 20, 21, 22, 23] },
  { name: '近畿', codes: [24, 25, 26, 27, 28, 29, 30] },
  { name: '中国', codes: [31, 32, 33, 34, 35] },
  { name: '四国', codes: [36, 37, 38, 39] },
  { name: '九州・沖縄', codes: [40, 41, 42, 43, 44, 45, 46, 47] },
];

export default function PrefectureList({ visited, mode, onSelect }: Props) {
  const router = useRouter();

  const filteredPrefectures = PREFECTURES.filter((prefecture) => {
    return mode === 'visited' ? visited[prefecture.name] : !visited[prefecture.name];
  });

  const handleSelect = (code: number) => {
    onSelect?.();

    if (mode === 'visited') {
      router.push(`/visited/${code}`);
    } else {
      router.push(`/unvisited/${code}`);
    }
  };

  return (
    <>
      {REGIONS.map((region) => {
        const prefectures = filteredPrefectures.filter((prefecture) => region.codes.includes(prefecture.code));

        if (prefectures.length === 0) return null;

        return (
          <section key={region.name} className={styles.region}>
            <h3 className={styles.regionTitle}>{region.name}</h3>

            <ul className={styles.list}>
              {prefectures.map((prefecture) => (
                <li key={prefecture.code}>
                  <button type="button" onClick={() => handleSelect(prefecture.code)}>
                    {prefecture.name}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
