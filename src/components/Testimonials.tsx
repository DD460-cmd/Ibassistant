import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

const clientLogos = [
  { name: 'Мята', url: 'https://static.tildacdn.pro/tild3837-6437-4663-b037-653033336532/myata.png', color: '142, 249, 252' },
  { name: 'Urbo', url: 'https://static.tildacdn.pro/tild3137-3463-4131-b161-333362303937/urbo.png', color: '142, 252, 204' },
  { name: 'Go Sushi', url: 'https://static.tildacdn.pro/tild3564-3831-4039-a264-323062363839/gosushi.png', color: '142, 252, 157' },
  { name: 'Vanilla', url: 'https://static.tildacdn.pro/tild3835-3561-4334-b566-626436316564/vanilla.png', color: '215, 252, 142' },
  { name: 'Грузинский двор', url: 'https://static.tildacdn.pro/tild3963-6239-4235-b633-373737656263/gruzinsky_dvor.png', color: '252, 252, 142' },
  { name: 'Lagman Town', url: 'https://static.tildacdn.pro/tild6166-6364-4462-b334-663637353132/lagman_town.png', color: '252, 208, 142' },
  { name: 'Arafat', url: 'https://static.tildacdn.pro/tild6636-3937-4431-b831-323664373330/arafat.png', color: '252, 142, 142' },
  { name: 'Comf Pro', url: 'https://static.tildacdn.pro/tild3664-3232-4631-b336-333764366133/comf_pro.png', color: '252, 142, 239' },
];

export function Testimonials() {
  return (
    <section id="clients" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Наши клиенты</h2>
          <p className="text-lg text-slate-300">
            Компании, которые уже доверили нам автоматизацию своего бизнеса.
          </p>
        </div>

        <div 
          className="slider"
          style={{
            '--width': '350px',
            '--height': '300px',
            '--quantity': clientLogos.length
          } as React.CSSProperties}
        >
          <div className="list">
            {clientLogos.map((logo, index) => (
              <div 
                key={index} 
                className="item" 
                style={{ '--position': index + 1 } as React.CSSProperties}
              >
                <div className="slider-card">
                  <img 
                    src={logo.url} 
                    alt={logo.name} 
                    referrerPolicy="no-referrer"
                    className="max-h-32 object-contain"
                  />
                  <p className="font-bold text-white text-3xl text-center drop-shadow-md">{logo.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
