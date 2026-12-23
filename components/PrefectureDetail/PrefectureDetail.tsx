import Image from 'next/image';
import { PREFECTURES } from '@/data/prefectures';
import { PREFECTURE_DETAILS } from '@/data/prefectureDetails';
import styles from './PrefectureDetail.module.css';
import { notFound } from 'next/navigation';
import PrefectureHeader from '../PrefectureHeader/PrefectureHeader';

type Props = {
  code: number;
  label?: string;
};

export default function PrefectureDetail({ code, label }: Props) {
  const prefecture = PREFECTURES.find((item) => item.code === code);
  const detail = PREFECTURE_DETAILS[code];

  if (!prefecture || !detail) {
    notFound();
  }

  return (
    <>
      <PrefectureHeader code={code} label={label} />
      <main className={styles.main}>
        <section className={styles.feature}>
          <h2 className={styles.sectionTitle}>特徴</h2>
          <p className={styles.description}>{detail.description}</p>
        </section>

        <div className={styles.contentGroup}>
          <section className={styles.contentItem}>
            <h2 className={styles.sectionTitle}>ご当地グルメ</h2>
            <Image
              className={styles.contentImage}
              src={detail.gourmet.image}
              alt={detail.gourmet.alt}
              width={600}
              height={400}
            />
            <p className={styles.contentName}>{detail.gourmet.name}</p>
          </section>

          <section className={styles.contentItem}>
            <h2 className={styles.sectionTitle}>観光スポット</h2>
            <Image
              className={styles.contentImage}
              src={detail.spots.image}
              alt={detail.spots.alt}
              width={600}
              height={400}
            />
            <p className={styles.contentName}>{detail.spots.name}</p>
          </section>
        </div>
      </main>
    </>
  );
}
