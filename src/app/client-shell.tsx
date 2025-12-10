// src/app/client-shell.tsx
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

export default function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      <main className="min-h-[60vh]">{children}</main>
      <Footer />
    </>
  );
}
