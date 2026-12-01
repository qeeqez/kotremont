import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackgroundDecorations } from "@/components/layout/BackgroundDecorations";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <BackgroundDecorations />
      <Header />
      <main className="relative z-10 pt-0">
          {children}
      </main>
      <Footer />
    </div>
  );
};
