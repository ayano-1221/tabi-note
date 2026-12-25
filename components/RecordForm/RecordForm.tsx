'use client';

import { PREFECTURES } from '@/data/prefectures';
import { loadVisitRecords, saveVisitRecords } from '@/lib/visitedStorage';
import styles from './RecordForm.module.css';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type Props = {
  code?: number;
  initialCode?: number;
};

export default function RecordForm({ code, initialCode }: Props) {
  const router = useRouter();

  const [prefectureCode, setPrefectureCode] = useState(String(code ?? initialCode ?? ''));

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isDayTrip, setIsDayTrip] = useState(false);
  const [impression, setImpression] = useState('');

  const isEditing = code !== undefined;

  // 編集の場合は既存の記録を読み込む
  useEffect(() => {
    if (code === undefined) return;

    const records = loadVisitRecords();
    const record = records[code];

    if (record) {
      setStartDate(record.startDate);
      setEndDate(record.endDate);
      setImpression(record.impression);
      setIsDayTrip(record.startDate === record.endDate);
    }
  }, [code]);

  // 訪問記録を保存する
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const selectedCode = Number(prefectureCode);

    const prefecture = PREFECTURES.find((item) => item.code === selectedCode);

    if (!prefecture) return;

    const records = loadVisitRecords();

    // 新規登録先に既存記録がある場合は確認する
    if (!isEditing && records[selectedCode]) {
      const confirmed = window.confirm('この県にはすでに訪問記録があります。上書きしますか？');

      if (!confirmed) return;
    }

    const newRecord = {
      prefecture: prefecture.name,
      startDate,
      endDate: isDayTrip ? startDate : endDate,
      impression,
    };

    saveVisitRecords({
      ...records,
      [selectedCode]: newRecord,
    });

    alert('訪問記録を保存しました！');

    router.push(`/visited/${selectedCode}`);
  };

  // 訪問記録を削除する
  const handleDelete = () => {
    const confirmed = window.confirm('この訪問記録を削除しますか？');

    if (!confirmed) return;

    const records = loadVisitRecords();
    const newRecords = { ...records };

    delete newRecords[code!];

    saveVisitRecords(newRecords);

    alert('訪問記録を削除しました。');

    router.push('/');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formItem}>
        <label htmlFor="prefecture">訪問都道府県</label>

        <select
          id="prefecture"
          name="prefecture"
          value={prefectureCode}
          onChange={(e) => setPrefectureCode(e.target.value)}
          required
        >
          <option value="" disabled>
            都道府県を選択してください
          </option>

          {PREFECTURES.map((prefecture) => (
            <option key={prefecture.code} value={prefecture.code}>
              {prefecture.name}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.formItem}>
        <label>訪問日</label>

        <label className={styles.dayTripLabel}>
          <input type="checkbox" checked={isDayTrip} onChange={(e) => setIsDayTrip(e.target.checked)} />
          日帰り
        </label>

        <div>
          <label htmlFor="startDate">開始日</label>
          <input id="startDate" type="date" required value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>

        {!isDayTrip && (
          <div>
            <label htmlFor="endDate">終了日</label>
            <input
              id="endDate"
              type="date"
              required
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        )}
      </div>

      <div className={styles.formItem}>
        <label htmlFor="impression">感想</label>
        <textarea
          id="impression"
          name="impression"
          value={impression}
          onChange={(e) => setImpression(e.target.value)}
        />
      </div>

      <button type="submit" className={styles.submitButton}>
        {isEditing ? '更新する' : '登録する'}
      </button>

      {isEditing && (
        <button type="button" className={styles.deleteButton} onClick={handleDelete}>
          削除する
        </button>
      )}
    </form>
  );
}
