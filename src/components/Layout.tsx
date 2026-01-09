import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-125 h-125 bg-primary/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-150 h-150 bg-blue-500/5 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen" />
      </div>

      <Header />

      <main className="relative z-10 pt-0">
          {children}
      </main>

      <Footer />
    </div>
  );
};
