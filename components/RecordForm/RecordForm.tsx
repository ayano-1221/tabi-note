'use client';

import { PREFECTURES } from '@/data/prefectures';
import styles from './RecordForm.module.css';

type Props = {
  code: number;
};

export default function RecordForm({ code }: Props) {
  return (
    <form className={styles.form}>
      <div className={styles.formItem}>
        <label htmlFor="prefecture">訪問都道府県</label>
        <select id="prefecture" name="prefecture" defaultValue={code}>
          {PREFECTURES.map((prefecture) => (
            <option key={prefecture.code} value={prefecture.code}>
              {prefecture.name}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.formItem}>
        <label htmlFor="visitDate">訪問日</label>
        <input id="visitDate" name="visitDate" type="date" />
      </div>

      <div className={styles.formItem}>
        <label htmlFor="impression">感想</label>
        <textarea id="impression" name="impression" />
      </div>

      <button type="submit" className={styles.submitButton}>
        登録する
      </button>
    </form>
  );
}
