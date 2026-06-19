import React from 'react';
import { contentData } from '../data';
import { Shield, Sparkles, TrendingUp } from 'lucide-react';

export default function Stats() {
  return (
    <section id="stats" className="py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Intro header with copper label & standard H2 */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="block text-[0.75rem] font-semibold tracking-[0.1em] text-[#0D7377] uppercase">
            системный аутсорсинг в цифрах
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#1A1D23] tracking-tight">
            Опыт, застрахованный договором и доверием
          </h2>
          <p className="text-[#6D7180] text-sm sm:text-base leading-relaxed">
            Помогаем избавить собственников бизнеса от рутины, выстроить белые, прозрачные процессы налогового учета и защитить критическую ИТ-инфраструктуру от внешних рисков.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {contentData.stats.map((stat, idx) => {
            // Apply copper edge to the most attractive B2B guarantee card ("0 руб")
            const isGuaranteed = stat.value === "0 руб" || stat.value === "100%";
            return (
              <div
                key={idx}
                className={`card-premium group relative flex flex-col justify-between min-h-[220px] ${
                  isGuaranteed ? 'card-copper-edge' : ''
                }`}
              >
                <div>
                  {/* Big Number */}
                  <div className="text-[3.5rem] font-extrabold leading-none text-[#0D7377] font-mono tracking-tight group-hover:scale-105 transition-transform duration-300 origin-left">
                    {stat.value}
                  </div>
                  {/* Label */}
                  <h3 className="text-base font-bold text-[#1A1D23] mt-4 mb-2 group-hover:text-[#0D7377] transition-colors duration-200">
                    {stat.label}
                  </h3>
                </div>

                <div className="mt-2">
                  <p className="text-xs text-[#6D7180] leading-relaxed">
                    {stat.description}
                  </p>
                </div>

                {/* Micro copper dot layout for premium highlight */}
                {isGuaranteed && (
                  <div className="absolute top-4 right-4 bg-[#C06C4C]/10 text-[#C06C4C] rounded-full p-1">
                    <Shield className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
