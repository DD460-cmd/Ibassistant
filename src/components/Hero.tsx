import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenContactModal: () => void;
}

export function Hero({ onOpenContactModal }: HeroProps) {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <div>
            <span className="inline-block py-1 px-3 rounded-full bg-brand-500/20 text-white text-sm font-semibold tracking-wider mb-6 border border-brand-500/30">
              АВТОМАТИЗАЦИЯ БИЗНЕСА И УЧЁТ
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Бизнес на <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-slate-300">автопилоте</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              Установка программного обеспечения для ведения учёта и продажа торгового оборудования. Мы помогаем магазинам, ресторанам и производствам работать эффективнее.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onOpenContactModal}
                className="glowing-btn"
              >
                Оставить заявку
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="#software"
                className="glowing-btn"
              >
                Наши программы
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-400" />
                <span>Опыт более 10 лет</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-400" />
                <span>Поддержка 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-400" />
                <span>Обучение персонала</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
