import Image from 'next/image';
import Link from 'next/link';
import { PREFECTURES } from '@/data/prefectures';
import { PREFECTURE_DETAILS } from '@/data/prefectureDetails';
import styles from './PrefectureHeader.module.css';

type Props = {
  code: number;
  label?: string;
  editHref?: string;
};

export default function PrefectureHeader({ code, label, editHref }: Props) {
  const prefecture = PREFECTURES.find((item) => item.code === code);
  const detail = PREFECTURE_DETAILS[code];

  if (!prefecture || !detail) return null;

  return (
    <>
      <div className={styles.headerImageWrap}>
        <Image
          className={styles.headerImage}
          src={detail.header.image}
          alt={detail.header.alt}
          width={1200}
          height={400}
        />
      </div>

      <div className={styles.statusWrap}>
        {label && <span className={styles.statusLabel}>{label}</span>}

        {editHref && (
          <Link href={editHref} className={styles.editButton}>
            編集する
          </Link>
        )}
      </div>

      <section className={styles.prefectureInfo}>
        <p className={styles.prefectureName}>
          <img className={styles.locationMark} src="/locationIcon.svg" alt="" />
          {prefecture.name}
        </p>

        <p className={styles.capital}>県庁所在地：{detail.capital}</p>
      </section>
    </>
  );
}
