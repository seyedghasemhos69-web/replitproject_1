import { Header } from "./Header";
import { Footer } from "./Footer";

interface RootLayoutProps {
  children: React.ReactNode;
}

export function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full bg-background font-sans text-foreground">
      <Header />
      <main className="flex-1 flex flex-col relative w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
}
