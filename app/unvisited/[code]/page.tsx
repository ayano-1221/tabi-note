import Link from 'next/link';
import PrefectureDetail from '@/components/PrefectureDetail/PrefectureDetail';
import styles from './page.module.css';
import Image from 'next/image';

type Props = {
  params: Promise<{
    code: string;
  }>;
};

export default async function UnvisitedPage({ params }: Props) {
  const { code } = await params;

  return (
    <>
      <div className={styles.page}>
        <PrefectureDetail code={Number(code)} label="未訪問" />
        <div className={styles.btnWrap}>
          <Link href={`/record?code=${code}`} className={styles.recordBtn}>
            記録する
            <span>
              <Image className={styles.penIcon} src="/penIcon.svg" alt="" width={20} height={20} />
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}
