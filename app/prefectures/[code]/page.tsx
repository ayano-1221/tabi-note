import PrefectureDetail from '@/components/PrefectureDetail/PrefectureDetail';

type Props = {
  params: Promise<{
    code: string;
  }>;
};

export default async function PrefectureDetailPage({ params }: Props) {
  const { code } = await params;

  return <PrefectureDetail code={Number(code)} />;
}
