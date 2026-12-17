import SectionTitle from "@/components/SectionTitle";
import SkillBadge from "@/components/SkillBadge";
import { skills } from "@/data/skills";

export const metadata = {
  title: "Skills | Soraya Bacolodan",
  description: "Technical and creative skills of Soraya Bacolodan.",
};

export default function SkillsPage() {
  return (
    <section>
      <SectionTitle title="Technical Skills" subtitle="Tools and disciplines I use while learning and creating." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => (
          <article key={skill.id} className="rounded-[22px] border border-[#f0dae4] bg-white p-6 text-center shadow-[0_10px_30px_rgba(151,104,125,0.08)] dark:border-[#4a3941] dark:bg-[#2c2327]">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#fdeaf1] text-sm font-black text-[#dc6c91] dark:bg-[#44343b]">
              {skill.icon}
            </div>
            <h2 className="mt-4 font-bold text-[#6f5963] dark:text-[#fff7fa]">{skill.name}</h2>
            <p className="mt-1 text-xs text-[#9a858e]">{skill.level}</p>
          </article>
        ))}
      </div>
      <div className="mt-10 text-center">
        <a href="/resume.pdf" download className="rounded-full border-2 border-[#dc6c91] px-6 py-3 text-sm font-bold text-[#dc6c91]">
          Download my resume
        </a>
      </div>
    </section>
  );
}
