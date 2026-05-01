import { motion } from 'framer-motion';

const plans = [
  {
    name: "Стандарт",
    subtitle: "Для одного филиала",
    description: "Идеальное решение для барбершопов и студий, которые хотят автоматизировать запись и избавиться от рутины в Директе.",
    setup: {
      price: "80 000 ₸",
      title: "Единоразовый платеж (Setup Fee)",
      features: [
        { strong: "Индивидуальная настройка:", text: "Разворачиваем выделенную базу данных только под ваш салон." },
        { strong: "Брендирование:", text: "Адаптация интерфейса под ваши фирменные цвета и добавление логотипа." },
        { strong: "Подключение домена:", text: "Техническая настройка и привязка адреса сайта." },
        { strong: "Первичное наполнение:", text: "Вносим список услуг, прайс-лист и профили мастеров для старта." }
      ]
    },
    subscription: {
      title: "Ежемесячная подписка",
      options: [
        { price: "20 000 ₸", text: "Базовый запуск на платформе" },
        { price: "25 000 ₸", text: "Брендированное решение с доменом" }
      ],
      features: [
        { strong: "Бесперебойная работа 24/7:", text: "Оплата мощностей сервера и защита ваших данных." },
        { strong: "Личная страница онлайн-записи:", text: "Клиенты бронируют время в пару кликов." },
        { strong: "CRM-система:", text: "Календарь, графики мастеров и база клиентов." },
        { strong: "Мгновенные уведомления:", text: "Telegram-оповещения о новых бронях и отменах." },
        { strong: "Техническая поддержка:", text: "Оперативно решаем любые вопросы." },
        { strong: "Без скрытых платежей:", text: "Количество мастеров, услуг и записей не ограничено." }
      ]
    },
    accent: false
  },
  {
    name: "Сеть",
    subtitle: "Для нескольких филиалов",
    description: "Для растущего бизнеса. Единая система управления для всех ваших точек в одном окне.",
    setup: {
      price: "120 000 ₸",
      title: "Единоразовый платеж (Setup Fee)",
      features: [
        { strong: "Мульти-локационная архитектура:", text: "Сложная база данных, связывающая все филиалы в единую экосистему." },
        { strong: "Настройка прав доступа:", text: "Создание ролей (Владелец видит всё, администраторы — только свои точки)." },
        { strong: "Всё из тарифа «Стандарт»:", text: "Брендирование, привязка домена, помощь с наполнением." }
      ]
    },
    subscription: {
      title: "Ежемесячная подписка",
      options: [
        { price: "25 000 ₸", text: "Базовый запуск на платформе" },
        { price: "30 000 ₸", text: "Брендированное решение с доменом" }
      ],
      features: [
        { strong: "Единая страница записи:", text: "Выбор филиала на карте/списком, затем выбор мастера." },
        { strong: "Общая клиентская база:", text: "Клиенту не нужно регистрироваться заново в другой вашей точке." },
        { strong: "Сводная аналитика (Reports):", text: "Статистика по выручке и загруженности по всей сети и филиалам." },
        { strong: "Всё из подписки «Стандарт»:", text: "CRM, Telegram-оповещения, сервера, поддержка 24/7." }
      ]
    },
    accent: true
  }
];

export default function PricingSection() {
  return (
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-luxury-light mb-4 md:mb-6">Инвестиции в продукт</h2>
        <p className="text-white/50 text-base md:text-xl font-light">
          Прозрачные условия без скрытых комиссий агрегаторов.
        </p>
      </div>

      {/* Pricing Grid - 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-stretch max-w-7xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            /* Убрали scale-105, добавили h-full, чтобы они были абсолютно ровными по высоте */
            className={`relative rounded-[2rem] md:rounded-[2.5rem] p-[1px] overflow-hidden flex flex-col h-full`}
          >
            {/* Animated Glow Border Wrapper for the accent plan */}
            {plan.accent && (
              <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] animate-border-spin opacity-40"></div>
            )}

            {/* Card Content */}
            <div className={`p-6 md:p-12 flex flex-col flex-grow rounded-[2rem] md:rounded-[2.5rem] relative z-10 ${
              plan.accent 
                ? 'bg-[#141414]' 
                : 'bg-white/5 border border-white/10'
            }`}>
              
              {/* Header */}
              <div className="mb-8 md:mb-10 flex-shrink-0 min-h-0 md:min-h-[140px]">
                <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-3 sm:gap-0">
                  <h3 className="text-3xl md:text-4xl font-display font-medium text-white">{plan.name}</h3>
                  <span className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-center ${plan.accent ? 'bg-accent-gold text-black' : 'bg-white/10 text-white/70'}`}>
                    {plan.subtitle}
                  </span>
                </div>
                <p className="text-white/60 text-base md:text-lg font-light leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="w-full h-px bg-white/10 mb-8 md:mb-10 flex-shrink-0" />

              {/* Setup Fee Section */}
              <div className="mb-8 md:mb-10 flex-shrink-0">
                <h4 className="text-xs md:text-sm tracking-widest uppercase text-white/40 font-semibold mb-4 md:mb-6 flex items-center gap-4">
                  <span className="whitespace-nowrap">1. {plan.setup.title}</span>
                  <div className="h-px bg-white/10 flex-grow"></div>
                </h4>
                <div className="text-3xl md:text-4xl font-light font-sans mb-6 md:mb-8 text-white">{plan.setup.price}</div>
                <p className="text-white/50 text-xs md:text-sm mb-4 md:mb-6 font-medium">Что вы получаете при запуске:</p>
                <ul className="space-y-3 md:space-y-4">
                  {plan.setup.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 md:gap-4 text-white/70 text-xs md:text-sm leading-relaxed">
                      <span className="text-accent-gold mt-1">—</span>
                      <span><span className="text-white font-medium">{feature.strong}</span> {feature.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Monthly Subscription Section */}
              <div className="mb-10 md:mb-12 flex-grow flex flex-col">
                <h4 className="text-xs md:text-sm tracking-widest uppercase text-white/40 font-semibold mb-4 md:mb-6 flex items-center gap-4">
                  <span className="whitespace-nowrap">2. {plan.subscription.title}</span>
                  <div className="h-px bg-white/10 flex-grow"></div>
                </h4>
                
                <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                  {plan.subscription.options.map((opt, i) => (
                    <div key={i} className="flex flex-col sm:flex-row justify-between sm:items-center p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/5 gap-2 sm:gap-0">
                      <span className="text-white font-sans text-lg md:text-xl whitespace-nowrap">{opt.price} <span className="text-sm text-white/40">/ мес</span></span>
                      <span className="text-white/60 text-xs md:text-sm sm:max-w-[50%] sm:text-right">{opt.text}</span>
                    </div>
                  ))}
                </div>

                <p className="text-white/50 text-xs md:text-sm mb-4 md:mb-6 font-medium">Что входит в ежемесячную оплату:</p>
                <ul className="space-y-3 md:space-y-4">
                  {plan.subscription.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 md:gap-4 text-white/70 text-xs md:text-sm leading-relaxed">
                      <span className="text-accent-gold mt-1">—</span>
                      <span><span className="text-white font-medium">{feature.strong}</span> {feature.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <a 
                href={`https://wa.me/77087171518?text=${encodeURIComponent(`Здравствуйте! Меня заинтересовал тариф «${plan.name}». Хочу обсудить детали.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-4 md:py-5 mt-auto text-xs md:text-sm tracking-widest uppercase font-semibold rounded-full transition-all duration-300 flex-shrink-0 text-center ${
                  plan.accent
                    ? 'bg-accent-gold text-black hover:bg-white hover:scale-[1.02]'
                    : 'bg-white/10 text-white hover:bg-white hover:text-black hover:scale-[1.02]'
                }`}
              >
                Выбрать тариф
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
