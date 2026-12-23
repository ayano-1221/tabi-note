import { notFound } from 'next/navigation';
import { PREFECTURES } from '@/data/prefectures';
import VisitedRecord from '@/components/VisitedRecord/VisitedRecord';

type Props = {
  params: Promise<{
    code: string;
  }>;
};

export default async function VisitedPage({ params }: Props) {
  const { code } = await params;
  const prefectureCode = Number(code);

  const prefecture = PREFECTURES.find((item) => item.code === prefectureCode);

  if (!prefecture) {
    notFound();
  }

  return (
    <div>
      <VisitedRecord code={prefectureCode} />
    </div>
  );
}
