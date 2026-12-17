import SectionTitle from "@/components/SectionTitle";
import SkillBadge from "@/components/SkillBadge";
import { skills } from "@/data/skills";

export const metadata = {
  title: "About | Soraya Bacolodan",
  description: "Biography, education, skills and career goals.",
};

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <SectionTitle title="About Me" />
      <section className="grid items-center gap-8 md:grid-cols-[280px_1fr]">
        <div className="relative mx-auto h-72 w-full max-w-[280px] overflow-hidden rounded-[28px] border-4 border-white shadow-[0_12px_35px_rgba(159,98,122,0.16)]">
          <img src="/about-photo.png" alt="Soraya as a child" className="h-full w-full object-cover" />
        </div>
        <div className="rounded-[28px] border border-[#f1d9e3] bg-white/70 p-6 dark:border-[#4a3941] dark:bg-[#2c2327] sm:p-8">
          <p className="leading-8 text-[#735f67] dark:text-[#d8cbd1]">
            Hi! I’m Soraya Bacolodan, a BS Information Technology student and aspiring digital designer
            who loves bridging technology with creative design. I am curious, adaptable, and continuously
            developing practical projects, from web interfaces and digital illustrations to UI/UX experiences.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="font-bold text-[#a94f70]">Education</h3>
              <p className="mt-1 text-sm leading-6">Bachelor of Science in Information Technology<br />Holy Cross of Davao College</p>
            </div>
            <div>
              <h3 className="font-bold text-[#a94f70]">Career Goals</h3>
              <p className="mt-1 text-sm leading-6">Grow in digital design, UI/UX, frontend development, and web development.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="text-center">
        <h3 className="mb-5 text-xl font-bold text-[#a94f70]">Core Skills</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {skills.slice(0, 8).map((skill) => <SkillBadge key={skill.id} name={skill.name} />)}
        </div>
        <a
          href="/resume.pdf"
          download
          className="mt-7 inline-block rounded-full border-2 border-[#dc6c91] px-6 py-3 text-sm font-bold text-[#dc6c91]"
        >
          Download resume
        </a>
      </section>
    </div>
  );
}
