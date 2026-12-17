export default function SkillBadge({ name }) {
  return (
    <span className="rounded-full border border-[#edced9] bg-[#fff5f8] px-4 py-2 text-sm font-semibold text-[#9a6176] dark:border-[#59434d] dark:bg-[#34262d] dark:text-[#ffc4d5]">
      {name}
    </span>
  );
}
