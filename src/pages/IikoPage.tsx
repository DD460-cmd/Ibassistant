import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, ChefHat, LineChart, Users, Smartphone, Truck, CreditCard } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const features = [
  {
    title: 'iikoFront',
    description: 'Удобная касса и управление залом. Быстрый прием заказов, интерактивная карта столов и разделение счетов.',
    icon: ChefHat,
  },
  {
    title: 'iikoOffice',
    description: 'Складской учет и финансы. Автоматическое списание ингредиентов, инвентаризация и расчет фудкоста.',
    icon: LineChart,
  },
  {
    title: 'iikoDashboard',
    description: 'Аналитика для руководителя. Ключевые показатели бизнеса в реальном времени на экране вашего смартфона.',
    icon: Users,
  },
  {
    title: 'iikoWaiter',
    description: 'Мобильный официант. Прием заказов прямо у столика гостя, мгновенная отправка на кухню.',
    icon: Smartphone,
  },
  {
    title: 'iikoDelivery',
    description: 'Управление доставкой. Интеграция с агрегаторами, контроль курьеров и тепловые карты заказов.',
    icon: Truck,
  },
  {
    title: 'iikoCard',
    description: 'Программа лояльности. Бонусы, скидки, акции и персонализированные предложения для ваших гостей.',
    icon: CreditCard,
  },
];

export function IikoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-iiko-500 selection:text-white relative overflow-hidden">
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
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-iiko-600/30 blur-[100px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, -50, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-rose-600/20 blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[20%] w-[30%] h-[30%] rounded-full bg-pink-600/20 blur-[100px]"
        />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-[0.03]" />
      </div>

      <div className="relative z-10">
        <Navbar />
        
        <main className="pt-24">
          {/* Hero Section */}
          <section className="relative py-20 lg:py-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center max-w-4xl mx-auto">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-iiko-500/20 text-iiko-400 border border-iiko-500/30 font-semibold text-sm mb-8">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-iiko-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-iiko-500"></span>
                    </span>
                    Умная система управления рестораном
                  </div>
                  <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
                    Единая экосистема для вашего бизнеса — <span className="text-transparent bg-clip-text bg-gradient-to-r from-iiko-400 to-rose-400">iiko</span>
                  </h1>
                  <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
                    Касса, склад, персонал, гости, финансы и аналитика в одной системе. iiko помогает увеличивать выручку и снижать издержки.
                  </p>

                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a
                      href="#pricing"
                      className="glowing-btn"
                      style={{ '--glow-color': 'var(--color-iiko-600)' } as React.CSSProperties}
                    >
                      Подключить iiko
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
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Возможности системы iiko</h2>
                <p className="text-lg text-slate-300">Всё, что нужно для успешного ресторана, кафе или сети заведений</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div
                    key={feature.title}
                    className="bg-slate-800/40 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-slate-700/50"
                  >
                    <div className="w-12 h-12 bg-iiko-500/20 text-iiko-400 rounded-xl flex items-center justify-center mb-6">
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
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Почему выбирают iiko?</h2>
                  <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                    iiko автоматизирует рутину, защищает от злоупотреблений и предоставляет точные данные для принятия верных управленческих решений.
                  </p>
                  <ul className="space-y-6">
                    {[
                      'Снижение фудкоста: точный учет продуктов и автоматическое списание',
                      'Увеличение выручки: рост скорости обслуживания и лояльности гостей',
                      'Прозрачность бизнеса: P&L отчет, движение средств и баланс в реальном времени',
                      'Управление персоналом: автоматический расчет зарплат и мотивация'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="mt-1 bg-iiko-500/20 p-1 rounded-full shrink-0">
                          <CheckCircle2 className="w-5 h-5 text-iiko-400" />
                        </div>
                        <span className="text-slate-300 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 lg:p-12 text-white">
                  <h3 className="text-2xl font-bold mb-6">Идеально подходит для:</h3>
                  <ul className="space-y-6">
                    {[
                      'Ресторанов и кафе',
                      'Сетей быстрого питания (Фаст-фуд)',
                      'Кофеен и пекарен',
                      'Служб доставки еды',
                      'Столовых и фудкортов'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="mt-1 bg-iiko-500/20 p-1 rounded-full shrink-0">
                          <CheckCircle2 className="w-5 h-5 text-iiko-400" />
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
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Тарифы iikoCloud</h2>
                <p className="text-lg text-slate-400">Выберите подходящее решение для вашего бизнеса</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {/* Plan 1 */}
                <div className="bg-slate-800/40 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-2">Cloud Start</h3>
                  <p className="text-slate-400 mb-6">Для небольших заведений</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {['Кассовый терминал', 'Базовый складской учет', 'Управление меню и ценами', 'Стандартные отчеты'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-iiko-400 shrink-0" />
                        <span className="text-slate-300 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full glowing-btn" style={{ '--glow-color': 'var(--color-iiko-600)' } as React.CSSProperties}>
                    Выбрать тариф
                  </button>
                </div>

                {/* Plan 2 */}
                <div className="bg-iiko-600/20 backdrop-blur-sm rounded-3xl p-8 border border-iiko-500/50 flex flex-col relative transform md:-translate-y-4 shadow-xl shadow-iiko-900/50">
                  <div className="absolute top-0 right-0 bg-iiko-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-2xl uppercase tracking-wider">
                    Популярный
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Cloud Pro</h3>
                  <p className="text-iiko-200 mb-6">Для растущего бизнеса</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {['Всё из тарифа Start', 'Продвинутый склад и финансы', 'Мобильный официант', 'Программа лояльности', 'Интеграция с доставкой'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-iiko-400 shrink-0" />
                        <span className="text-slate-100 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full glowing-btn" style={{ '--glow-color': 'var(--color-iiko-600)' } as React.CSSProperties}>
                    Выбрать тариф
                  </button>
                </div>

                {/* Plan 3 */}
                <div className="bg-slate-800/40 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-2">Cloud Enterprise</h3>
                  <p className="text-slate-400 mb-6">Для ресторанных сетей</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {['Всё из тарифа Pro', 'Централизованное управление', 'Консолидированная отчетность', 'Фабрика-кухня', 'API для интеграций'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-iiko-400 shrink-0" />
                        <span className="text-slate-300 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full glowing-btn" style={{ '--glow-color': 'var(--color-iiko-600)' } as React.CSSProperties}>
                    Выбрать тариф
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
