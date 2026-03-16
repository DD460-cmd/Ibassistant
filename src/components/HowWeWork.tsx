import { motion } from 'motion/react';
import { Settings, BookOpen, MonitorSmartphone, HeadphonesIcon } from 'lucide-react';

const steps = [
  {
    title: 'Установка',
    description: 'Детальная настройка и установка системы и оборудования для комфортной работы. Качественное решение поставленных задач.',
    icon: Settings,
    imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Обучение',
    description: 'Обучаем персонал и владельцев. Находим подход к каждому клиенту, делая информацию доступной и легкой.',
    icon: BookOpen,
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Удаленный доступ',
    description: 'Возможность удаленного управления системой. Сокращает время реакции при наличии вопросов или проблем.',
    icon: MonitorSmartphone,
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: '24/7 Поддержка',
    description: 'Круглосуточная техническая поддержка без выходных и праздников. Быстрая реакция — наш залог успеха!',
    icon: HeadphonesIcon,
    imageUrl: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=2070&auto=format&fit=crop'
  },
];

interface HowWeWorkProps {
  onOpenContactModal: () => void;
}

export function HowWeWork({ onOpenContactModal }: HowWeWorkProps) {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Как проходит процесс работы?</h2>
            <p className="text-lg text-slate-300 mb-8">
              Для нас важен каждый клиент. Мы заключаем долгосрочные отношения, чтобы всегда быть готовыми помочь и подобрать актуальное решение.
            </p>
            <button
              onClick={onOpenContactModal}
              className="glowing-btn"
            >
              Связаться с нами
            </button>
          </div>
          
          <div className="md:w-2/3 grid sm:grid-cols-2 gap-6">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="bg-slate-800/40 backdrop-blur-sm rounded-3xl shadow-sm border border-slate-700/50 overflow-hidden group flex flex-col"
              >
                <div className="h-40 w-full overflow-hidden relative">
                  <img 
                    src={step.imageUrl} 
                    alt={step.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 w-10 h-10 bg-brand-500 text-white rounded-xl flex items-center justify-center shadow-lg">
                    <step.icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="p-6 flex-grow">
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-300 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
