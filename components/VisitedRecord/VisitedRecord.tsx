'use client';

import { useEffect, useState } from 'react';
import { loadVisitRecords } from '@/lib/visitedStorage';
import type { VisitRecord } from '@/data/visitRecords';
import styles from './VisitedRecord.module.css';
import PrefectureButton from '@/components/PrefectureButton/PrefectureButton';
import PrefectureHeader from '@/components/PrefectureHeader/PrefectureHeader';
import Image from 'next/image';

type Props = {
  code: number;
};

export default function VisitedRecord({ code }: Props) {
  const [record, setRecord] = useState<VisitRecord | null>(null);

  useEffect(() => {
    const records = loadVisitRecords();
    setRecord(records[code] ?? null);
  }, [code]);

  if (!record) {
    return <p>訪問記録がありません。</p>;
  }

  return (
    <div className={styles.page}>
      <PrefectureHeader code={code} label="訪問済み" editHref={`/record/${code}`} />

      <div className={styles.main}>
        <div className={styles.info}>
          <div className={styles.visitDate}>
            <Image src="/calendarIcon.svg" alt="" width={20} height={20} />
            {record.startDate}
            {record.startDate !== record.endDate && ` ～ ${record.endDate}`}
          </div>
        </div>

        <h2 className={styles.sectionTitle}>感想</h2>

        <p className={styles.description}>{record.impression || '感想はまだありません。'}</p>

        <div className={styles.buttonWrap}>
          <PrefectureButton
            label="県詳細ページへ"
            onClick={() => {
              window.location.href = `/prefectures/${code}`;
            }}
          />
        </div>
      </div>
    </div>
  );
}
