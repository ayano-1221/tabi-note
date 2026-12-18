'use client';

import { useEffect, useRef, useState } from 'react';
import { PREFECTURES, type PrefectureStatus } from '@/data/prefectures';
import styles from './JapanMap.module.css';

type Props = {
  visited: PrefectureStatus;
  isLoaded: boolean;
};

export default function JapanMap({ visited, isLoaded }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  // ① SVG地図を読み込む
  useEffect(() => {
    const controller = new AbortController();

    fetch('/japan-map.svg', {
      signal: controller.signal,
    })
      .then((response) => response.text())
      .then((svg) => {
        if (!mapRef.current) return;

        mapRef.current.innerHTML = svg;
        setIsMapLoaded(true);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('地図の読み込みに失敗しました', error);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  // ② 訪問状況に合わせて地図の色を変更する
  useEffect(() => {
    if (!isMapLoaded || !isLoaded) return;

    const paths = mapRef.current?.querySelectorAll('path[data-code]');

    paths?.forEach((path) => {
      const code = Number(path.getAttribute('data-code'));

      const prefecture = PREFECTURES.find((item) => item.code === code);

      if (!prefecture) return;

      if (visited[prefecture.name]) {
        path.setAttribute('fill', '#556F4E');
      } else {
        path.setAttribute('fill', '#96B188');
      }
    });
  }, [visited, isMapLoaded, isLoaded]);

  return <div ref={mapRef} className={styles.map} />;
}
