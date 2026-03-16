import { motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Building2, MapPin, CreditCard, Landmark, FileText, Hash } from 'lucide-react';

export function BankDetailsPage() {
  return (
    <div className="min-h-screen bg-slate-900 font-sans selection:bg-brand-500 selection:text-white flex flex-col relative overflow-hidden">
      {/* Background Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.3, 0.15],
            x: [0, 50, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-600/30 blur-[100px]"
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
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow pt-32 pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="bg-slate-800/40 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-slate-700/50"
            >
              <div className="bg-slate-800/60 px-8 py-12 text-center border-b border-slate-700/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-600/20 to-blue-600/20" />
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 relative z-10">Реквизиты компании</h1>
                <p className="text-slate-300 text-lg relative z-10">Официальная информация для сотрудничества и оплаты</p>
              </div>

              <div className="p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  <div className="flex gap-4 group">
                    <div className="w-14 h-14 rounded-2xl bg-slate-700/50 flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors border border-slate-600/50 group-hover:border-brand-500/50">
                      <Building2 className="w-7 h-7 text-brand-400 group-hover:text-brand-300 transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 mb-1">Компания</p>
                      <p className="text-xl font-semibold text-white">ИП IBA</p>
                    </div>
                  </div>

                  <div className="flex gap-4 group">
                    <div className="w-14 h-14 rounded-2xl bg-slate-700/50 flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors border border-slate-600/50 group-hover:border-brand-500/50">
                      <MapPin className="w-7 h-7 text-brand-400 group-hover:text-brand-300 transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 mb-1">Адрес</p>
                      <p className="text-lg font-semibold text-white">Казахстан, г. Алматы, р-н Ауэзовский, ул. Жайдарман, дом 6</p>
                    </div>
                  </div>

                  <div className="flex gap-4 group">
                    <div className="w-14 h-14 rounded-2xl bg-slate-700/50 flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors border border-slate-600/50 group-hover:border-brand-500/50">
                      <FileText className="w-7 h-7 text-brand-400 group-hover:text-brand-300 transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 mb-1">БИН (ИИН)</p>
                      <p className="text-xl font-mono font-semibold text-white">780928400141</p>
                    </div>
                  </div>

                  <div className="flex gap-4 group">
                    <div className="w-14 h-14 rounded-2xl bg-slate-700/50 flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors border border-slate-600/50 group-hover:border-brand-500/50">
                      <Landmark className="w-7 h-7 text-brand-400 group-hover:text-brand-300 transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 mb-1">Банк</p>
                      <p className="text-xl font-semibold text-white">АО "Kaspi Bank"</p>
                    </div>
                  </div>

                  <div className="flex gap-4 group">
                    <div className="w-14 h-14 rounded-2xl bg-slate-700/50 flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors border border-slate-600/50 group-hover:border-brand-500/50">
                      <Hash className="w-7 h-7 text-brand-400 group-hover:text-brand-300 transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 mb-1">КБе</p>
                      <p className="text-xl font-semibold text-white">19</p>
                    </div>
                  </div>

                  <div className="flex gap-4 group">
                    <div className="w-14 h-14 rounded-2xl bg-slate-700/50 flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors border border-slate-600/50 group-hover:border-brand-500/50">
                      <CreditCard className="w-7 h-7 text-brand-400 group-hover:text-brand-300 transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 mb-1">БИК</p>
                      <p className="text-xl font-mono font-semibold text-white">CASPKZKA</p>
                    </div>
                  </div>

                  <div className="flex gap-4 md:col-span-2 group mt-4 p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                    <div className="w-16 h-16 rounded-2xl bg-brand-500/20 flex items-center justify-center shrink-0 border border-brand-500/30">
                      <CreditCard className="w-8 h-8 text-brand-400" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="text-sm text-slate-400 mb-1">Номер счёта</p>
                      <p className="text-2xl md:text-3xl font-mono font-bold text-white break-all tracking-wider">KZ13722S000034341779</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
