import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const MockDashboard = () => (
  <motion.div 
    animate={{ y: [0, -15, 0] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    className="relative w-full aspect-[4/3] max-w-[600px] mx-auto lg:ml-auto lg:mr-0 mt-12 lg:mt-0"
  >
    {/* Decorative background glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-accent-gold/30 blur-[100px] rounded-full z-0"></div>
    
    {/* Glassmorphism Container */}
    <div className="relative z-10 w-full h-full bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_30px_80px_rgba(0,0,0,0.07)] rounded-3xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="h-14 border-b border-white/40 flex items-center px-6 gap-4">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-black/10"></div>
          <div className="w-3 h-3 rounded-full bg-black/10"></div>
          <div className="w-3 h-3 rounded-full bg-black/10"></div>
        </div>
        <div className="ml-auto w-24 h-6 rounded-full bg-black/5"></div>
        <div className="w-8 h-8 rounded-full bg-black/10"></div>
      </div>
      
      {/* Body */}
      <div className="flex flex-1 p-6 gap-6">
        {/* Sidebar */}
        <div className="w-1/4 hidden sm:flex flex-col gap-4">
          <div className="w-full h-8 rounded-lg bg-black/5"></div>
          <div className="w-3/4 h-3 rounded-full bg-black/5 mt-4"></div>
          <div className="w-5/6 h-3 rounded-full bg-black/5"></div>
          <div className="w-4/5 h-3 rounded-full bg-black/5"></div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Top Cards */}
          <div className="flex gap-4">
            <div className="flex-1 h-28 rounded-2xl bg-gradient-to-br from-white/60 to-white/20 border border-white/50 p-5 flex flex-col justify-between shadow-sm">
              <div className="w-1/2 h-3 rounded-full bg-black/10"></div>
              <div className="w-3/4 h-8 rounded-lg bg-black/20"></div>
            </div>
            <div className="flex-1 h-28 rounded-2xl bg-gradient-to-br from-accent-gold/30 to-accent-gold/5 border border-white/50 p-5 flex flex-col justify-between shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full blur-xl -mr-10 -mt-10"></div>
              <div className="w-1/2 h-3 rounded-full bg-black/20"></div>
              <div className="w-3/4 h-8 rounded-lg bg-black/80"></div>
            </div>
          </div>
          
          {/* List/Table */}
          <div className="flex-1 rounded-2xl bg-white/50 border border-white/50 p-5 flex flex-col gap-5 shadow-sm">
            <div className="w-1/3 h-4 rounded-full bg-black/10 mb-2"></div>
            {[1,2,3].map(i => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-black/5 flex-shrink-0"></div>
                <div className="flex-1 flex flex-col gap-2.5">
                  <div className="w-1/2 h-3 rounded-full bg-black/10"></div>
                  <div className="w-1/4 h-2 rounded-full bg-black/5"></div>
                </div>
                <div className="w-16 h-6 rounded-full bg-black/5 hidden sm:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

export default function HeroSection() {
  return (
    <section className="min-h-screen w-full bg-brand-ivory text-black flex flex-col relative overflow-hidden pt-28 md:pt-32 pb-20">
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 flex-grow flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto">
          
          {/* Left Column - Content */}
          <div className="flex flex-col items-start text-left max-w-2xl">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/10 mb-8 bg-white/50 backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse"></span>
              <span className="text-xs md:text-sm font-medium tracking-widest text-black/70 uppercase">Кастомная разработка для бьюти-сферы</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-bold leading-[1.1] mb-6 md:mb-8 text-black tracking-tight"
            >
              Система управления салоном, которая работает на <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] to-[#B8860B]">ваш бренд.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-base sm:text-lg md:text-xl text-black/60 mb-10 md:mb-12 font-light leading-relaxed max-w-xl"
            >
              Индивидуальный сайт с онлайн-записью 24/7 и мощная CRM-система под капотом. Никаких агрегаторов. Полный контроль над базой клиентов и расписанием.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <a 
                href="https://wa.me/77087171518?text=Здравствуйте!%20Хочу%20посмотреть%20демо%20вашей%20CRM-системы."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-black text-white rounded-full font-medium transition-all hover:bg-black/90 hover:-translate-y-1 flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.3)]"
              >
                Посмотреть демо
              </a>
              <button 
                onClick={() => {
                  window.scrollTo({
                    top: document.body.scrollHeight,
                    behavior: 'smooth'
                  });
                }}
                className="w-full sm:w-auto px-8 py-4 bg-transparent text-black border border-black/20 rounded-full font-medium transition-all hover:bg-black/5 hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Узнать цены <ArrowRight className="w-4 h-4 opacity-50" />
              </button>
            </motion.div>
          </div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            <MockDashboard />
          </motion.div>

        </div>
      </div>

      {/* Ticker / Бегущая строка */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden whitespace-nowrap py-4 flex z-20 opacity-30 pointer-events-none">
        <div className="animate-marquee flex gap-12 items-center text-black uppercase font-sans tracking-[0.2em] text-xs font-bold">
          <span>Custom Booking Flow</span>
          <span className="w-1 h-1 rounded-full bg-black/50"></span>
          <span>Admin Dashboard</span>
          <span className="w-1 h-1 rounded-full bg-black/50"></span>
          <span>Telegram Notifications</span>
          <span className="w-1 h-1 rounded-full bg-black/50"></span>
          <span>Employee Management</span>
          <span className="w-1 h-1 rounded-full bg-black/50"></span>
          <span>PostgreSQL & Supabase</span>
          <span className="w-1 h-1 rounded-full bg-black/50"></span>
          
          {/* Repeat for seamless loop */}
          <span>Custom Booking Flow</span>
          <span className="w-1 h-1 rounded-full bg-black/50"></span>
          <span>Admin Dashboard</span>
          <span className="w-1 h-1 rounded-full bg-black/50"></span>
          <span>Telegram Notifications</span>
          <span className="w-1 h-1 rounded-full bg-black/50"></span>
          <span>Employee Management</span>
          <span className="w-1 h-1 rounded-full bg-black/50"></span>
          <span>PostgreSQL & Supabase</span>
        </div>
      </div>
      
      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply z-30" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
    </section>
  );
}
