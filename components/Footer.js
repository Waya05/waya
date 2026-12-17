export default function Footer({ name }) {
  return (
    <footer className="mt-16 border-t border-[#f3dfe7] px-5 py-8 text-center text-sm text-[#8a747f] dark:border-[#4a3941] dark:text-[#cbbcc2]">
      <p>© {new Date().getFullYear()} {name} | BS Information Technology Student</p>
    </footer>
  );
}
