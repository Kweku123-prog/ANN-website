export default function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="surface-card px-6 py-12 text-center">
      <h3 className="mb-2 text-2xl font-bold text-slate-900">{title}</h3>
      <p className="mx-auto max-w-xl text-sm text-slate-500">{description}</p>
    </div>
  );
}
