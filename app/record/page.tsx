import RecordForm from '@/components/RecordForm/RecordForm';

type Props = {
  searchParams: Promise<{
    code?: string;
  }>;
};

export default async function RecordPage({ searchParams }: Props) {
  const { code } = await searchParams;

  return (
    <div>
      <RecordForm initialCode={code ? Number(code) : undefined} />
    </div>
  );
}
