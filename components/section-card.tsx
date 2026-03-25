export function SectionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-[#8B237D]/10 bg-white p-6 shadow-xl shadow-slate-200/50">
      <div className="mb-5 border-b border-slate-100 pb-4">
        <h2 className="text-xl font-black tracking-tight text-[#8B237D]">{title}</h2>
        {subtitle && <p className="mt-1 text-sm font-medium text-slate-500">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}