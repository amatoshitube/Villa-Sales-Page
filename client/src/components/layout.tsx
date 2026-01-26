import Navbar from "@/components/navbar";
import { Link } from "wouter";
import { useLanguage } from "@/lib/translations";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { lang, t } = useLanguage();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="bg-foreground text-white py-12 border-t border-white/10">
        <div className="container mx-auto px-8 md:px-12 lg:px-20 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-serif font-bold text-white">LOMBOK ESTATES</div>
          <div className="text-sm text-white/40 text-center md:text-left">
            © 2026 Lombok Estates. {t.footer.rights} <br/>
            {t.footer.disclaimer}
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-white/60 hover:text-white transition-colors">{t.footer.privacy}</a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">{t.footer.terms}</a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">{t.footer.contact}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
