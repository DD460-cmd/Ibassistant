import { motion } from 'motion/react';
import { ShoppingCart, Wrench, GraduationCap, LifeBuoy, Server, ShieldCheck } from 'lucide-react';

const services = [
  {
    title: 'Автоматизация под ключ',
    description: 'Полный цикл внедрения систем учета для вашего бизнеса: от аудита до запуска.',
    icon: Server,
    color: 'text-brand-600',
    bgColor: 'bg-brand-50',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop',
  },
  {
    title: 'Продажа оборудования',
    description: 'Подбор и поставка надежного кассового и торгового оборудования под ваши задачи.',
    icon: ShoppingCart,
    color: 'text-brand-600',
    bgColor: 'bg-brand-50',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1950&auto=format&fit=crop',
  },
  {
    title: 'Установка и настройка',
    description: 'Монтаж оборудования, установка ПО и интеграция всех компонентов в единую систему.',
    icon: Wrench,
    color: 'text-brand-600',
    bgColor: 'bg-brand-50',
    imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Обучение персонала',
    description: 'Проведение тренингов для сотрудников и руководителей по работе с новыми программами.',
    icon: GraduationCap,
    color: 'text-brand-600',
    bgColor: 'bg-brand-50',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Техническая поддержка',
    description: 'Круглосуточная помощь, решение технических проблем и консультации 24/7.',
    icon: LifeBuoy,
    color: 'text-brand-600',
    bgColor: 'bg-brand-50',
    imageUrl: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Защита данных',
    description: 'Настройка резервного копирования и обеспечение безопасности вашей коммерческой информации.',
    icon: ShieldCheck,
    color: 'text-brand-600',
    bgColor: 'bg-brand-50',
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop',
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Наши услуги</h2>
          <p className="text-lg text-slate-300">
            Комплексный подход к автоматизации: мы берем на себя все технические вопросы, чтобы вы могли сосредоточиться на бизнесе.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="rounded-3xl border border-slate-700/50 group bg-slate-800/40 backdrop-blur-sm overflow-hidden flex flex-col"
            >
              <div className="h-48 w-full overflow-hidden relative">
                <img 
                  src={service.imageUrl} 
                  alt={service.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80" />
                <div className={`absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-brand-500 text-white flex items-center justify-center shadow-lg`}>
                  <service.icon className="w-6 h-6" />
                </div>
              </div>
              <div className="p-8 flex-grow">
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
