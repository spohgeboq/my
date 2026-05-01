import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const realFeatures = [
  {
    title: "Личный Сайт (Ваш Бренд)",
    description: "Вы получаете не просто ссылку на запись, а стильный современный сайт. Ваш собственный домен, ваши фирменные цвета и логотип. Клиенты видят только вас, а не ваших конкурентов в соседней вкладке агрегатора."
  },
  {
    title: "Управление Услугами",
    description: "Гибкая настройка прайс-листа под ваш бизнес. Создавайте категории, меняйте цены в пару кликов и задавайте точный тайминг для каждой процедуры. Система автоматически рассчитает доступные окна для клиентов, исключая любые накладки по времени."
  },
  {
    title: "Управление Мастерами",
    description: "Детальная настройка графиков работы персонала. Добавляйте сотрудников, назначайте им индивидуальные смены, выходные и перерывы. Мастера могут отслеживать свою личную загрузку, а вы получаете прозрачную картину по всему салону."
  },
  {
    title: "Telegram-Уведомления",
    description: "Держите руку на пульсе бизнеса 24/7. Моментальные оповещения прямо в ваш Telegram о новых записях, отменах или переносах. Вы и ваши мастера узнаете об изменениях за доли секунды, сводя к минимуму риск «пустых» окон."
  },
  {
    title: "Интерактивный Журнал и База Клиентов",
    description: "Полный отказ от бумажных блокнотов. Интерактивный календарь для управления расписанием и единая база клиентов. Вся история визитов и контакты надежно защищены в облаке: база всегда принадлежит только вам и никогда не потеряется при смене администратора."
  },
  {
    title: "Доступ с любого устройства (Мобильность)",
    description: "Облачная архитектура позволяет вам управлять салоном откуда угодно. Контролируйте загрузку и записи прямо с телефона, даже находясь в другом городе."
  },
  {
    title: "Умное разделение прав (Безопасность)",
    description: "Строгая ролевая система. Владелец имеет полный доступ ко всей аналитике, администратор управляет только расписанием, а мастер видит только свои записи. Никакой утечки данных."
  }
];

export default function FeaturesSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex flex-col lg:flex-row gap-10 md:gap-20 relative">
        
        {/* Sidebar (Sticky on Desktop, Normal on Mobile) */}
        <div className="lg:w-1/3">
          <div className="relative lg:sticky lg:top-32">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-luxury-light mb-4 md:mb-6 leading-tight">
              Мощная <br className="hidden lg:block"/>Админ-панель
            </h2>
            <p className="text-white/60 text-base md:text-lg font-light mb-6 md:mb-8 leading-relaxed">
              Это не просто сайт-визитка. Вы получаете закрытую экосистему для автоматизации рутины. Профессиональный инструмент, который наводит порядок в бизнес-процессах, разгружает администратора и полностью исключает человеческий фактор при записи.
            </p>
            <div className="w-12 h-1 bg-accent-gold rounded-full mb-10 lg:mb-0"></div>
          </div>
        </div>

        {/* Scrolling Features (Right) with Center Focus Effect on Desktop */}
        <div className="lg:w-2/3 space-y-6 md:space-y-24 py-0 md:py-32">
          {realFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={isMobile ? { opacity: 0, y: 20 } : { opacity: 0.3, scale: 0.9 }}
              whileInView={isMobile ? { opacity: 1, y: 0 } : { opacity: 1, scale: 1 }}
              viewport={isMobile ? { once: true, margin: "-10%" } : { margin: "-30% 0px -30% 0px" }} 
              transition={{ duration: 0.5 }}
              className="bg-white/5 border border-white/10 rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-12 transition-all duration-500 will-change-transform"
            >
              <h3 className="text-2xl md:text-4xl font-display font-medium mb-4 md:mb-6 text-white">
                {feature.title}
              </h3>
              <p className="text-white/60 text-base md:text-xl font-light leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
