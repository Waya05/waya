import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata = {
  title: "Soraya Bacolodan | Portfolio",
  description: "Portfolio of Soraya Bacolodan, an IT student and digital designer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className="bg-[#fffafd] text-[#5e4a52] antialiased dark:bg-[#241d21] dark:text-[#fff7fa]">
        <ThemeProvider>
          <Navbar />
          <main className="mx-auto min-h-[70vh] max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
            {children}
          </main>
          <Footer name="Soraya Bacolodan" />
        </ThemeProvider>
      </body>
    </html>
  );
}
