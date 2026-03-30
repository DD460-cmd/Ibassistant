import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Users, Target, MessageSquare, LayoutTemplate, Shield, Zap } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const features = [
  {
    title: 'CRM',
    description: 'Управляйте продажами и клиентами. Воронки продаж, автоматизация, аналитика и маркетинг в одной системе.',
    icon: Target,
  },
  {
    title: 'Задачи и проекты',
    description: 'Организуйте работу команды. Диаграмма Ганта, Канбан, учет времени и контроль поручений.',
    icon: Zap,
  },
  {
    title: 'Совместная работа',
    description: 'Общайтесь легко. Чаты, видеозвонки, общие календари и корпоративный диск для всех сотрудников.',
    icon: Users,
  },
  {
    title: 'Контакт-центр',
    description: 'Все каналы связи в одном месте. Телефония, соцсети, мессенджеры и почта подключены к CRM.',
    icon: MessageSquare,
  },
  {
    title: 'Сайты и магазины',
    description: 'Создавайте сайты без программирования. Конструктор сайтов с готовыми шаблонами и встроенной CRM.',
    icon: LayoutTemplate,
  },
  {
    title: 'Безопасность',
    description: 'Ваши данные под защитой. Резервное копирование, защита от DDoS и двухфакторная авторизация.',
    icon: Shield,
  },
];

export function BitrixPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-bitrix-500 selection:text-white relative overflow-hidden">
      {/* Global Animated Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.3, 0.15],
            x: [0, 50, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-bitrix-600/30 blur-[100px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, -50, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[20%] w-[30%] h-[30%] rounded-full bg-cyan-600/20 blur-[100px]"
        />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-[0.05]" />
      </div>

      <div className="relative z-10">
        <Navbar />
        
        <main className="pt-24">
          {/* Hero Section */}
          <section className="relative py-20 lg:py-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center max-w-4xl mx-auto">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bitrix-500/20 text-bitrix-400 border border-bitrix-500/30 font-semibold text-sm mb-8">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-bitrix-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-bitrix-500"></span>
                    </span>
                    Корпоративный портал №1
                  </div>
                  <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
                    Всё для работы компании в <span className="text-transparent bg-clip-text bg-gradient-to-r from-bitrix-400 to-cyan-400">Битрикс24</span>
                  </h1>
                  <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
                    CRM, видеозвонки, задачи, проекты, чаты, документы и многое другое. Бесплатно для неограниченного числа сотрудников.
                  </p>

                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a
                      href="#pricing"
                      className="glowing-btn"
                      style={{ '--glow-color': 'var(--color-bitrix-500)' } as React.CSSProperties}
                    >
                      Начать бесплатно
                      <ArrowRight className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Grid */}
          <section className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Инструменты Битрикс24</h2>
                <p className="text-lg text-slate-300">Пять важных инструментов для вашего бизнеса</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div
                    key={feature.title}
                    className="bg-slate-800/40 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-slate-700/50"
                  >
                    <div className="w-12 h-12 bg-bitrix-500/20 text-bitrix-400 rounded-xl flex items-center justify-center mb-6">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-slate-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Почему Битрикс24?</h2>
                  <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                    Битрикс24 заменяет десятки сервисов. Все инструменты тесно связаны между собой, что делает работу удобной и эффективной.
                  </p>
                  <ul className="space-y-6">
                    {[
                      'Единое рабочее пространство для всей команды',
                      'Автоматизация рутины и бизнес-процессов',
                      'Полный контроль над продажами и клиентами',
                      'Доступ с любого устройства (Web, Desktop, Mobile)'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="mt-1 bg-bitrix-500/20 p-1 rounded-full shrink-0">
                          <CheckCircle2 className="w-5 h-5 text-bitrix-400" />
                        </div>
                        <span className="text-slate-300 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 lg:p-12 text-white">
                  <h3 className="text-2xl font-bold mb-6">Подходит для любого бизнеса:</h3>
                  <ul className="space-y-6">
                    {[
                      'Малый и средний бизнес',
                      'Крупные корпорации',
                      'Отделы продаж и маркетинга',
                      'IT-компании и агентства',
                      'Производство и услуги'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="mt-1 bg-bitrix-500/20 p-1 rounded-full shrink-0">
                          <CheckCircle2 className="w-5 h-5 text-bitrix-400" />
                        </div>
                        <span className="text-slate-300 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Pricing/Plans */}
          <section id="pricing" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Тарифы Битрикс24</h2>
                <p className="text-lg text-slate-400">Выберите тариф, который подходит именно вам</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {/* Plan 1 */}
                <div className="bg-slate-800/40 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-2">Бесплатный</h3>
                  <p className="text-slate-400 mb-6">Для старта бизнеса</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {['Неограниченно сотрудников', 'Базовая CRM', 'Задачи и проекты', 'Чат и видеозвонки', '5 ГБ места на диске'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-bitrix-400 shrink-0" />
                        <span className="text-slate-300 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full glowing-btn" style={{ '--glow-color': 'var(--color-bitrix-500)' } as React.CSSProperties}>
                    Начать бесплатно
                  </button>
                </div>

                {/* Plan 2 */}
                <div className="bg-bitrix-600/20 backdrop-blur-sm rounded-3xl p-8 border border-bitrix-500/50 flex flex-col relative transform md:-translate-y-4 shadow-xl shadow-bitrix-900/50">
                  <div className="absolute top-0 right-0 bg-bitrix-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-2xl uppercase tracking-wider">
                    Популярный
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Стандартный</h3>
                  <p className="text-bitrix-200 mb-6">Для совместной работы</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {['До 50 сотрудников', 'Продвинутая CRM', 'Маркетинг', 'Документы онлайн', '100 ГБ места на диске'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-bitrix-400 shrink-0" />
                        <span className="text-slate-100 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full glowing-btn" style={{ '--glow-color': 'var(--color-bitrix-500)' } as React.CSSProperties}>
                    Купить тариф
                  </button>
                </div>

                {/* Plan 3 */}
                <div className="bg-slate-800/40 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-2">Профессиональный</h3>
                  <p className="text-slate-400 mb-6">Для максимальных продаж</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {['До 100 сотрудников', 'Автоматизация бизнес-процессов', 'Сквозная аналитика', 'Учет рабочего времени', '1024 ГБ места на диске'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-bitrix-400 shrink-0" />
                        <span className="text-slate-300 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full glowing-btn" style={{ '--glow-color': 'var(--color-bitrix-500)' } as React.CSSProperties}>
                    Купить тариф
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
