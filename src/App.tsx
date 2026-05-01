import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FeaturesSection from './components/FeaturesSection';
import PricingSection from './components/PricingSection';

function App() {
  return (
    <div className="bg-brand-ivory text-black selection:bg-black selection:text-white">

      {/* Premium minimal header */}
      <header className="fixed top-0 left-0 w-full z-50 py-4 md:py-6 px-4 md:px-6 mix-blend-difference text-white pointer-events-none">
        <div className="container mx-auto flex justify-between items-center">
          <div className="font-sans font-bold text-sm tracking-widest uppercase">
            Spohgeboq
          </div>
          <a
            href="https://wa.me/77087171518?text=Здравствуйте!%20Я%20хочу%20обсудить%20создание%20сайта%20и%20CRM-системы%20для%20моего%20бизнеса."
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans font-medium text-sm tracking-widest uppercase pointer-events-auto cursor-pointer hover:opacity-70 transition-opacity"
          >
            Связаться
          </a>
        </div>
      </header>

      <main className="w-full">
        {/* Hero Section has its own sticky effect inside to parallax out */}
        <div className="relative z-10">
          <HeroSection />
        </div>

        {/* Other sections use normal flow but have inner scroll effects */}
        <div className="relative z-20 bg-brand-cream rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.1)] pt-10">
          <AboutSection />
        </div>

        <div className="relative z-30 bg-brand-slate text-white pt-20 pb-32">
          <FeaturesSection />
        </div>

        <div className="relative z-40 bg-brand-black text-white pt-20 pb-32">
          <PricingSection />
        </div>

        {/* Footer */}
        <footer className="w-full bg-brand-black text-white/30 text-center py-12 relative z-50 border-t border-white/10">
          <p className="text-sm font-light tracking-widest uppercase">© {new Date().getFullYear()} Custom Booking Systems.</p>
        </footer>
      </main>

    </div>
  );
}

export default App;
