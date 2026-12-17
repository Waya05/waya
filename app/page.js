import Link from "next/link";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

export default function Home() {
  return (
    <>
      <section className="grid min-h-[520px] items-center gap-12 py-12 md:grid-cols-[1.15fr_0.85fr]">
        <div className="text-center md:text-left">
          <p className="mb-3 text-lg font-bold uppercase tracking-[0.18em] text-[#dc6c91]">Hi, I'm Soraya!</p>
          <h1 className="text-4xl font-black leading-tight text-[#5a4a50] dark:text-[#fff7fa] sm:text-5xl lg:text-6xl">
            IT STUDENT &amp;<br />DIGITAL DESIGNER
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#77666d] dark:text-[#d8cbd1] md:mx-0">
            I'm an Information Technology student who loves blending tech, digital design, and creativity.
            Eager to learn anything, a simple girl, and a huge cat lover.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link href="/#skills" className="rounded-full border-2 border-[#dc6c91] bg-[#dc6c91] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(220,108,145,0.18)] transition hover:-translate-y-0.5 hover:bg-[#c95d82]">
              View skills
            </Link>
            <Link href="/#contact" className="rounded-full border-2 border-[#dc6c91] px-6 py-3 text-sm font-bold text-[#dc6c91] transition hover:-translate-y-0.5 hover:bg-[#fff0f5] dark:hover:bg-[#34262d]">
              Contact me
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[420px]">
          <div className="absolute inset-6 rounded-full bg-[#f9e1ea]" />
          <div className="relative aspect-square overflow-hidden rounded-full border-[6px] border-white shadow-[0_0_0_5px_#eeb1c5,0_20px_50px_rgba(123,82,99,0.18)] dark:border-[#3a2c33]">
            <Image src="/soraya-profile.png" alt="Soraya Bacolodan" fill priority sizes="(max-width: 768px) 90vw, 420px" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold text-[#a94f70] sm:text-4xl">About Me</h2>
        <div className="grid items-center gap-8 md:grid-cols-[280px_1fr]">
          <div className="relative mx-auto h-72 w-full max-w-[280px] overflow-hidden rounded-[28px] border-4 border-white shadow-[0_12px_35px_rgba(159,98,122,0.16)]">
            <img src="/about-photo.png" alt="Soraya as a child" className="h-full w-full object-cover" />
          </div>
          <div className="p-2">
            <p className="leading-8 text-[#735f67] dark:text-[#d8cbd1]">
              Hi! I'm Soraya Bacolodan, an IT student and aspiring digital designer who loves blending
              technology with creativity. I'm always eager to learn new things from web development and IT
              fundamentals to digital illustration and UI/UX design. At heart, I'm just a simple girl who
              loves digital design, is deeply obsessed with cats, and enjoys crafting clean, thoughtful
              digital experiences.
            </p>
            <Link href="/projects" className="mt-7 inline-block rounded-full border-2 border-[#dc6c91] px-6 py-3 text-sm font-bold text-[#dc6c91]">
              View my projects
            </Link>
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold text-[#a94f70] sm:text-4xl">Technical Skills</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <article key={skill.id} className="rounded-[22px] border border-[#f0dae4] bg-white p-6 text-center shadow-[0_10px_30px_rgba(151,104,125,0.08)] dark:border-[#4a3941] dark:bg-[#2c2327]">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#fdeaf1] text-sm font-black text-[#dc6c91] dark:bg-[#44343b]">
                {skill.icon}
              </div>
              <h3 className="mt-4 font-bold text-[#6f5963] dark:text-[#fff7fa]">{skill.name}</h3>
              <p className="mt-1 text-xs text-[#9a858e]">{skill.level}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold text-[#a94f70] sm:text-4xl">Academic &amp; Personal Projects</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.id} {...project} />)}
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold text-[#a94f70] sm:text-4xl">My Contact</h2>
        <div className="grid gap-8 rounded-[28px] border border-[#efd8e1] bg-[#fff4f7] p-7 dark:border-[#4a3941] dark:bg-[#2c2327] lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-2xl font-bold text-[#a94f70]">Get in Touch</p>
            <p className="mt-4 text-sm leading-7 text-[#806f75] dark:text-[#d8cbd1]">
              Let’s connect for collaborations, learning opportunities, or a friendly chat.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a href="mailto:soraya.bacolodan@gmail.com" className="block font-semibold text-[#725660]">Email: soraya.bacolodan@gmail.com</a>
              <p className="font-semibold text-[#725660] dark:text-[#d8cbd1]">Location: Davao City, Philippines</p>
              <a href="https://github.com/soraya-bacolodan" target="_blank" rel="noopener noreferrer" className="block font-semibold text-[#725660]">GitHub: soraya-bacolodan</a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
