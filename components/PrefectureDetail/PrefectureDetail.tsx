import Image from 'next/image';
import { PREFECTURES } from '@/data/prefectures';
import { PREFECTURE_DETAILS } from '@/data/prefectureDetails';
import styles from './PrefectureDetail.module.css';
import { notFound } from 'next/navigation';

type Props = {
  code: number;
};

export default function PrefectureDetail({ code }: Props) {
  const prefecture = PREFECTURES.find((item) => item.code === code);
  const detail = PREFECTURE_DETAILS[code];

  if (!prefecture || !detail) {
    notFound();
  }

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

      <main className={styles.main}>
        <section className={styles.prefectureInfo}>
          <p className={styles.prefectureName}>
            <span className={styles.locationMark} aria-hidden="true">
              <img className={styles.locationMark} src="/locationIcon.svg" alt="" />
            </span>
            {prefecture.name}
          </p>

          <p className={styles.capital}>県庁所在地：{detail.capital}</p>
        </section>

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
