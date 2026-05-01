import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function TiltCard({ children, className }: { children: React.ReactNode, className?: string }) {
  const [isMobile, setIsMobile] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    // Basic mobile detection
    if (window.innerWidth <= 768) {
      setIsMobile(true);
    }
  }, []);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleMouseMove = (e: any) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={isMobile ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`relative will-change-transform ${className}`}
    >
      <div style={isMobile ? {} : { transform: "translateZ(30px)" }} className="h-full">
        {children}
      </div>
    </motion.div>
  );
}

export default function AboutSection() {
  return (
    <section className="w-full py-16 md:py-32 overflow-hidden perspective-1000">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-luxury mb-4 md:mb-6">
            Никаких шаблонов. <br className="hidden md:block" />Только чистый код.
          </h2>
          <p className="text-black/60 text-lg md:text-xl font-light px-2">
            Меня зовут Ибрагим Нуркасым. Я Full-Stack разработчик. Создаю индивидуальные IT-решения для бизнеса, который ценит качество.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">

          <TiltCard className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] h-full flex flex-col justify-center"
            >
              <h3 className="text-xs md:text-sm uppercase tracking-widest text-black/50 font-semibold mb-3 md:mb-4">Подход</h3>
              <p className="text-lg md:text-2xl font-light leading-relaxed">
                Я разрабатываю полноценные платформы: от красивого личного сайта с онлайн-записью для ваших клиентов до скрытой административной панели для вас.
                Ваш бизнес перестает зависеть от дорогих сторонних агрегаторов.
              </p>
            </motion.div>
          </TiltCard>

          <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-0 md:space-y-6">
            <TiltCard>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-black text-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 flex flex-col justify-center items-center text-center shadow-[0_10px_40px_rgba(0,0,0,0.2)] h-full min-h-[160px]"
              >
                <h4 className="text-5xl md:text-6xl font-display font-bold mb-1 md:mb-2">3+</h4>
                <p className="text-white/60 font-medium tracking-wide uppercase text-xs md:text-sm">Года опыта</p>
              </motion.div>
            </TiltCard>

            <TiltCard>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-accent-gold text-black rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 flex flex-col justify-center items-center text-center shadow-[0_10px_40px_rgba(217,119,6,0.3)] h-full min-h-[160px]"
              >
                <h4 className="text-4xl md:text-6xl font-display font-bold mb-1 md:mb-2">100%</h4>
                <p className="text-black/70 font-medium tracking-wide uppercase text-xs md:text-sm leading-tight">Кастомный<br />продукт</p>
              </motion.div>
            </TiltCard>
          </div>

          <TiltCard className="md:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] h-full flex flex-col justify-center"
            >
              <h3 className="text-xs md:text-sm uppercase tracking-widest text-black/50 font-semibold mb-5">Технологический Стек</h3>
              
              <div className="flex flex-wrap gap-2 md:gap-3 mb-8">
                {['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'].map((tech) => (
                  <span key={tech} className="px-4 py-2 border border-black/10 rounded-full text-sm md:text-base font-medium text-black/80 bg-black/5 shadow-sm">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-6 border-t border-black/5">
                <p className="text-black/60 text-sm md:text-base font-light leading-relaxed md:pr-10">
                  <span className="text-black font-medium">Надежная архитектура под капотом</span> означает максимальную скорость загрузки страниц, банковский уровень безопасности данных ваших клиентов и возможность легко масштабировать систему при открытии новых филиалов.
                </p>
              </div>
            </motion.div>
          </TiltCard>

        </div>
      </div>
    </section>
  );
}
