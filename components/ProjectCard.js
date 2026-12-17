export default function ProjectCard({ title, description, techStack, link, image }) {
  return (
    <article className="flex flex-col rounded-[24px] border border-[#eedce3] bg-white p-6 shadow-[0_12px_35px_rgba(151,104,125,0.08)] dark:border-[#4a3941] dark:bg-[#2c2327]">
      <div className="mb-5 grid h-36 place-items-center overflow-hidden rounded-[18px] bg-gradient-to-br from-[#fff5f8] to-[#fde3ec] dark:from-[#3a2c33] dark:to-[#4b3540]">
        {image ? (
          <img src={image} alt={`${title} preview`} className="h-full w-full object-contain p-2" />
        ) : (
          <span className="text-4xl text-[#dc6c91]" aria-hidden="true">✦</span>
        )}
      </div>
      <h3 className="text-xl font-bold text-[#725660] dark:text-[#fff7fa]">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-[#806f75] dark:text-[#d8cbd1]">
        {description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {techStack.map((tech) => (
          <li
            key={tech}
            className="rounded-full bg-[#fdeaf1] px-3 py-1 text-xs font-semibold text-[#a95f79] dark:bg-[#44343b] dark:text-[#ffc4d5]"
          >
            {tech}
          </li>
        ))}
      </ul>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 text-sm font-bold text-[#c85d82] hover:underline"
      >
        View project
      </a>
    </article>
  );
}
