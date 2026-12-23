import { PREFECTURES } from '@/data/prefectures';
import { notFound } from 'next/navigation';
import RecordForm from '@/components/RecordForm/RecordForm';

type Props = {
  params: Promise<{
    code: string;
  }>;
};

export default async function RecordPage({ params }: Props) {
  const { code } = await params;
  const prefectureCode = Number(code);

  const prefecture = PREFECTURES.find((item) => item.code === prefectureCode);

  if (!prefecture) {
    notFound();
  }

  return (
    <main>
      <RecordForm code={prefectureCode} />
    </main>
  );
}
