import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Software() {
  return (
    <section id="software" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Программы для учёта</h2>
          <p className="text-lg text-slate-400">
            Программа автоматизирует ваш бизнес, наладит процесс работы, увеличит доход и сэкономит время.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {/* Rosta */}
          <div
            className="bg-slate-800 rounded-3xl p-8 lg:p-12 border border-slate-700 relative overflow-hidden group flex flex-col"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-rosta-500/10 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700" />
            
            <div className="relative z-10 flex-grow">
              <h3 className="text-3xl font-bold text-white mb-2">Rosta</h3>
              <p className="text-rosta-400 font-medium mb-6">Для магазинов и торговли</p>
              <p className="text-slate-300 mb-8 leading-relaxed">
                Универсальная программа для автоматизации розничных магазинов, супермаркетов, аптек и бутиков. Полный контроль над складом и продажами.
              </p>
              
              <ul className="space-y-4 mb-10">
                {['Учёт товаров и инвентаризация', 'Контроль кассиров и продаж', 'Аналитика и отчетность', 'Интеграция с оборудованием'].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-1 bg-rosta-500/20 p-1 rounded-full">
                      <Check className="w-4 h-4 text-rosta-400" />
                    </div>
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <Link to="/rosta" className="relative z-10 w-full glowing-btn mt-auto" style={{ '--glow-color': '#ffc107' } as React.CSSProperties}>
              Подробнее о Rosta
            </Link>
          </div>

          {/* iiko */}
          <div
            className="bg-slate-800 rounded-3xl p-8 lg:p-12 border border-slate-700 relative overflow-hidden group flex flex-col"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-iiko-500/10 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700" />
            
            <div className="relative z-10 flex-grow">
              <h3 className="text-3xl font-bold text-white mb-2">iiko</h3>
              <p className="text-iiko-400 font-medium mb-6">Для кафе и ресторанов</p>
              <p className="text-slate-300 mb-8 leading-relaxed">
                Система автоматизации для кафе, баров, служб доставки и ресторанов. Управление залом, кухней, складом и финансами в единой системе.
              </p>
              
              <ul className="space-y-4 mb-10">
                {['Управление заказами и столами', 'Складской учёт и техкарты', 'Мотивация персонала', 'Программы лояльности'].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-1 bg-iiko-500/20 p-1 rounded-full">
                      <Check className="w-4 h-4 text-iiko-400" />
                    </div>
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <Link to="/iiko" className="relative z-10 w-full glowing-btn mt-auto" style={{ '--glow-color': '#ff3377' } as React.CSSProperties}>
              Подробнее о iiko
            </Link>
          </div>

          {/* Bitrix24 */}
          <div
            className="bg-slate-800 rounded-3xl p-8 lg:p-12 border border-slate-700 relative overflow-hidden group flex flex-col"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-bitrix-500/10 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700" />
            
            <div className="relative z-10 flex-grow">
              <h3 className="text-3xl font-bold text-white mb-2">Bitrix24</h3>
              <p className="text-bitrix-400 font-medium mb-6">Для бизнеса и команд</p>
              <p className="text-slate-300 mb-8 leading-relaxed">
                Комплексное решение для управления бизнесом: CRM, задачи, проекты, контакт-центр и корпоративный портал в одном месте.
              </p>
              
              <ul className="space-y-4 mb-10">
                {['CRM и продажи', 'Задачи и проекты', 'Совместная работа', 'Автоматизация бизнес-процессов'].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-1 bg-bitrix-500/20 p-1 rounded-full">
                      <Check className="w-4 h-4 text-bitrix-400" />
                    </div>
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <Link to="/bitrix24" className="relative z-10 w-full glowing-btn mt-auto" style={{ '--glow-color': 'var(--color-bitrix-500)' } as React.CSSProperties}>
              Подробнее о Битрикс24
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
