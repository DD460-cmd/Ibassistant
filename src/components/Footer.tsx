import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contacts" className="bg-slate-950 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img 
                src="https://static.tildacdn.pro/tild3764-6564-4635-a461-326332643035/Frame_3.svg" 
                alt="IB Assistant Logo" 
                className="w-10 h-10 object-contain"
              />
              <span className="font-bold text-xl tracking-tight text-white">
                Assistant
              </span>
            </div>
            <p className="text-slate-400 max-w-sm mb-8">
              Центр автоматизации бизнеса и торговли. Установка программного обеспечения и продажа торгового оборудования.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Навигация</h3>
            <ul className="space-y-4">
              <li><a href="/#home" className="hover:text-white transition-colors">Главная</a></li>
              <li><a href="/#services" className="hover:text-white transition-colors">Услуги</a></li>
              <li><a href="/#software" className="hover:text-white transition-colors">Программы</a></li>
              <li><a href="/#clients" className="hover:text-white transition-colors">Клиенты</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Контакты</h3>
            <ul className="space-y-4">
              <li>
                <a href="tel:+77760626272" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 text-brand-400" />
                  +7 776 062 6272
                </a>
              </li>
              <li>
                <a href="tel:+77077626272" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 text-brand-400" />
                  +7 707 762 6272
                </a>
              </li>
              <li>
                <a href="mailto:it.bis.assistant@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Mail className="w-5 h-5 text-brand-400" />
                  it.bis.assistant@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-400 shrink-0" />
                <span>Казахстан</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} IB Assistant. Все права защищены.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="/bank-details" className="hover:text-white transition-colors">Реквизиты</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
