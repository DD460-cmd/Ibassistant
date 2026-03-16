import { motion } from 'motion/react';
import { Store, Factory, Hotel, UtensilsCrossed, Tractor, HardHat } from 'lucide-react';

const areas = [
  {
    title: 'Торговля',
    description: 'Автоматизация магазинов, супермаркетов, аптек и бутиков.',
    icon: Store,
    color: 'bg-brand-500',
    imageUrl: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=2072&auto=format&fit=crop'
  },
  {
    title: 'Производство',
    description: 'Учёт сырья, контроль этапов производства и складов.',
    icon: Factory,
    color: 'bg-brand-500',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Гостиничный бизнес',
    description: 'Управление бронированиями, номерным фондом и персоналом.',
    icon: Hotel,
    color: 'bg-brand-500',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Ресторанный бизнес',
    description: 'Автоматизация кафе, баров, ресторанов и служб доставки.',
    icon: UtensilsCrossed,
    color: 'bg-brand-500',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Сельское хозяйство',
    description: 'Учёт урожая, техники, ГСМ и контроль процессов.',
    icon: Tractor,
    color: 'bg-brand-500',
    imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Строительный бизнес',
    description: 'Учёт материалов, сметы, контроль объектов и техники.',
    icon: HardHat,
    color: 'bg-brand-500',
    imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop'
  },
];

export function BusinessAreas() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Сферы бизнеса</h2>
          <p className="text-lg text-slate-300">
            Мы подбираем индивидуальные решения для автоматизации и учёта в различных отраслях.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area, index) => (
            <div
              key={area.title}
              className="group rounded-3xl bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 overflow-hidden flex flex-col"
            >
              <div className="h-48 w-full overflow-hidden relative">
                <img 
                  src={area.imageUrl} 
                  alt={area.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80" />
                <div className={`absolute bottom-4 left-4 w-12 h-12 rounded-xl ${area.color} flex items-center justify-center text-white shadow-lg`}>
                  <area.icon className="w-6 h-6" />
                </div>
              </div>
              <div className="p-8 flex-grow">
                <h3 className="text-xl font-bold text-white mb-3">{area.title}</h3>
                <p className="text-slate-300 leading-relaxed">
                  {area.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
