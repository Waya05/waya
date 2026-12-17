import SectionTitle from "@/components/SectionTitle";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Soraya Bacolodan",
  description: "Send Soraya a message.",
};

export default function ContactPage() {
  return (
    <>
      <SectionTitle
        title="Contact"
        subtitle="Let’s connect for collaborations, learning opportunities, or a friendly chat."
      />
      <section className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[28px] border border-[#efd8e1] bg-white/70 p-7 dark:border-[#4a3941] dark:bg-[#2c2327]">
          <p className="text-2xl font-bold text-[#a94f70]">Get in touch</p>
          <p className="mt-4 text-sm leading-7 text-[#806f75] dark:text-[#d8cbd1]">
            I am open to collaborations, project opportunities, and conversations about technology or design.
          </p>
          <div className="mt-6 space-y-3 text-sm">
            <a href="mailto:soraya.bacolodan@gmail.com" className="block font-semibold text-[#725660] hover:text-[#c85d82]">Email: soraya.bacolodan@gmail.com</a>
            <p className="font-semibold text-[#725660] dark:text-[#d8cbd1]">Location: Davao City, Philippines</p>
            <a href="https://github.com/soraya-bacolodan" target="_blank" rel="noopener noreferrer" className="block font-semibold text-[#725660] hover:text-[#c85d82]">GitHub: soraya-bacolodan</a>
          </div>
        </div>
        <div className="rounded-[28px] border border-[#efd8e1] bg-white/70 p-7 dark:border-[#4a3941] dark:bg-[#2c2327]">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
