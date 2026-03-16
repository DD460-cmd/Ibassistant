import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Store, Utensils, Smartphone, Shield, Cloud, BarChart3 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const features = [
  {
    title: 'Tradepoint',
    description: 'Простое увеличение продаж. Удобное рабочее место кассира с поддержкой любого оборудования.',
    productIcon: 'https://rosta.kz/build/images/common/brand/icons/tradepoint-icon.svg?v=1.0',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Back Office',
    description: 'Полный контроль бизнеса. Управление ценами, складом, закупками и персоналом в одном окне.',
    productIcon: 'https://rosta.kz/build/images/common/brand/icons/backoffice-icon.svg?v=1.0',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop'
  },
  {
    title: 'Cabinet',
    description: 'Удалённое управление компанией. Доступ к аналитике и отчетам с любого устройства 24/7.',
    productIcon: 'https://rosta.kz/build/images/common/brand/icons/cabinet-icon.svg?v=1.0',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Garson',
    description: 'Продажи с помощью смартфона. Мобильное приложение для официантов и курьеров.',
    productIcon: 'https://rosta.kz/build/images/common/brand/icons/garson-icon.svg?v=1.0',
    imageUrl: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Protect',
    description: 'Защита ваших данных. Резервное копирование и контроль доступа сотрудников.',
    productIcon: 'https://rosta.kz/build/images/common/brand/icons/protect-icon.svg?v=1.0',
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop'
  },
  {
    title: 'RostaQR',
    description: 'Бесплатное QR-меню и безналичные чаевые для ресторанов и кафе.',
    productIcon: 'https://rqr.kz/images/logo-icon.svg',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop'
  },
];

export function RostaPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-rosta-500 selection:text-white relative overflow-hidden">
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
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-rosta-600/30 blur-[100px]"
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
          className="absolute top-[20%] right-[20%] w-[30%] h-[30%] rounded-full bg-purple-600/20 blur-[100px]"
        />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-[0.03]" />
      </div>

      <div className="relative z-10">
        <Navbar />
        
        <main className="pt-24">
          {/* Hero Section */}
          <section className="relative py-20 lg:py-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center max-w-4xl mx-auto">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rosta-500/20 text-rosta-400 border border-rosta-500/30 font-semibold text-sm mb-8">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rosta-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-rosta-500"></span>
                    </span>
                    Автоматизация торговли — магазин, ресторан
                  </div>
                  <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
                    Реактивно быстрая и предельно простая система <span className="text-transparent bg-clip-text bg-gradient-to-r from-rosta-400 to-blue-400">Rosta</span>
                  </h1>
                  <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
                    Автоматизация продаж, логистики и склада магазина, ресторана, кафе и общепита. Первые 7 дней — бесплатно.
                  </p>

                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a
                      href="#pricing"
                      className="glowing-btn"
                      style={{ '--glow-color': 'var(--color-rosta-500)' } as React.CSSProperties}
                    >
                      Попробовать бесплатно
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
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Продукты экосистемы Rosta</h2>
                <p className="text-lg text-slate-300">Всё необходимое для управления вашим бизнесом</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div
                    key={feature.title}
                    className="bg-slate-800/40 backdrop-blur-sm rounded-3xl shadow-sm border border-slate-700/50 overflow-hidden flex flex-col"
                  >
                    <div className="h-48 w-full overflow-hidden relative">
                      <img 
                        src={feature.imageUrl} 
                        alt={feature.title} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80" />
                      <div className="absolute bottom-4 left-4 w-12 h-12 bg-rosta-500 text-white rounded-xl flex items-center justify-center shadow-lg p-2">
                        <img src={feature.productIcon} alt={feature.title} className="w-full h-full object-contain filter brightness-0 invert" />
                      </div>
                    </div>
                    <div className="p-8 flex-grow">
                      <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                      <p className="text-slate-300 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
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
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Упрощение работы персонала</h2>
                  <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                    Путаница в отчетах, низкая производительность труда персонала, ошибки в учете складских товаров — исключить все это поможет комплексная автоматизация торговли Rosta.
                  </p>
                  <ul className="space-y-6">
                    {[
                      'Вариативность назначения: для склада, кассы, торгового зала',
                      'Информация в свободном доступе: запасы контролируются автоматически',
                      'Простые отчеты: ускорение приема/отпуска товаров',
                      'Понятный интерфейс: новые сотрудники быстро освоят программу'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="mt-1 bg-rosta-500/20 p-1 rounded-full shrink-0">
                          <CheckCircle2 className="w-5 h-5 text-rosta-400" />
                        </div>
                        <span className="text-slate-300 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 lg:p-12">
                  <h3 className="text-2xl font-bold text-white mb-6">Преимущества для посетителей</h3>
                  <ul className="space-y-6">
                    {[
                      'Быстрое обслуживание без заминок и очередей',
                      'Исключено мошенничество и ошибки кассира',
                      'Вежливость персонала за счет снижения утомляемости',
                      'Достоверная информация о стоимости и наличии товара'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="mt-1 bg-rosta-500/20 p-1 rounded-full shrink-0">
                          <CheckCircle2 className="w-5 h-5 text-rosta-400" />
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
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Выберите подходящий план</h2>
                <p className="text-lg text-slate-400">Первые 7 дней — бесплатно для всех тарифов</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Plan 1 */}
                <div className="bg-slate-800/40 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-2">Магазин</h3>
                  <p className="text-slate-400 mb-6">Для розничной торговли</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {['Аналитика и планирование продаж', 'Ваш логотип на чеках', 'Бонусные и накопительные системы', 'Динамическое изменение цен', 'Режим продаж, кассира и склада'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-rosta-400 shrink-0" />
                        <span className="text-slate-300 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full glowing-btn" style={{ '--glow-color': 'var(--color-rosta-500)' } as React.CSSProperties}>
                    Попробовать бесплатно
                  </button>
                </div>

                {/* Plan 2 */}
                <div className="bg-rosta-600/20 backdrop-blur-sm rounded-3xl p-8 border border-rosta-500/50 flex flex-col relative transform md:-translate-y-4 shadow-xl shadow-rosta-900/50">
                  <div className="absolute top-0 right-0 bg-rosta-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-2xl uppercase tracking-wider">
                    Популярный
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Ресторан</h3>
                  <p className="text-rosta-200 mb-6">Для кафе и общепита</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {['Режимы официанта и кассира', 'Технологические карты', 'Статус занятости столов', 'Перенос и отмена заказов', 'Расчёт себестоимости блюд'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-rosta-400 shrink-0" />
                        <span className="text-slate-100 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full glowing-btn" style={{ '--glow-color': 'var(--color-rosta-500)' } as React.CSSProperties}>
                    Попробовать бесплатно
                  </button>
                </div>

                {/* Plan 3 */}
                <div className="bg-slate-800/40 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-2">Услуги</h3>
                  <p className="text-slate-400 mb-6">Для сферы обслуживания</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {['Тарификация для сотрудников', 'Функциональные единицы измерения', 'Раздельные отчёты и аналитика', 'Ваш логотип на чеках', 'Продвинутая система отчётности'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-rosta-400 shrink-0" />
                        <span className="text-slate-300 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full glowing-btn" style={{ '--glow-color': 'var(--color-rosta-500)' } as React.CSSProperties}>
                    Попробовать бесплатно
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
