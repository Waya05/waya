export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-10 text-center">
      <h2 className="text-3xl font-bold tracking-tight text-[#a94f70] sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-stone-600 dark:text-stone-400">{subtitle}</p>
      )}
    </div>
  );
}
