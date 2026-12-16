import Link from "next/link";
import PageHeading from "../../components/PageHeading";
import SkillBadge from "../../components/SkillBadge";
import { skills } from "../../data/skills";
import { profile } from "../../data/profile";

export const metadata = {
  title: "About",
  description: "A little about my story, education, skills, and goals.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-[calc(100%-2.5rem)] max-w-6xl py-[5.5rem] sm:w-[calc(100%-4rem)]">
      <PageHeading
        description="A little background, the things I’m learning, and where I hope to go."
        eyebrow="The person behind the pixels"
        title="A little about me"
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-10">
          <section>
            <h2 className="font-serif text-2xl text-[var(--ink)]">My story</h2>
            <p className="mt-4 leading-8 text-[var(--muted)]">{profile.biography}</p>
            <p className="mt-4 text-sm leading-7 text-[var(--rose-deep)]">
              Make this paragraph your own: add a genuine detail about what
              inspires you or how you got interested in technology.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[var(--ink)]">A few things I’m learning</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {skills.slice(0, 5).map((skill) => (
                <SkillBadge key={skill.name} skill={skill.name} />
              ))}
            </div>
          </section>

          <section className="rounded-[1.5rem] bg-[var(--blush)] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--rose-deep)]">
              Looking ahead
            </p>
            <p className="mt-4 font-serif text-xl leading-8 text-[var(--ink)]">
              {profile.careerGoal}
            </p>
          </section>
        </div>

        <aside className="h-fit rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
          <h2 className="font-serif text-2xl text-[var(--ink)]">Education</h2>
          <div className="mt-6 border-l border-[var(--rose)] pl-5">
            <p className="font-medium text-[var(--ink)]">{profile.education.program}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">{profile.education.school}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">{profile.education.period}</p>
          </div>
          <p className="mt-6 text-xs leading-6 text-[var(--muted)]">
            Replace the education details above with your actual school,
            program, and dates.
          </p>
          <Link
            className="mt-7 inline-block text-sm font-semibold text-[var(--rose-deep)] underline-offset-4 hover:underline"
            href="/skills"
          >
            Explore my skills and resume →
          </Link>
        </aside>
      </div>
    </div>
  );
}
