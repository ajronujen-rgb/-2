import React from 'react';
import { Clock, ShieldCheck, Award, Briefcase, ChevronRight } from 'lucide-react';
import { contentData } from '../data';

interface StandardsProps {
  onLearnMoreClick: () => void;
}

export default function Standards({ onLearnMoreClick }: StandardsProps) {
  
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock':
        return <Clock className="w-6 h-6 text-[#0D7377]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#0D7377]" />;
      case 'Award':
        return <Award className="w-6 h-6 text-[#0D7377]" />;
      case 'Briefcase':
        return <Briefcase className="w-6 h-6 text-[#0D7377]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#0D7377]" />;
    }
  };

  return (
    <section id="standards" className="py-20 bg-[#FAF7F2] relative">
      {/* Wave bottom separator */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C06C4C]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Description with Copper Accent line */}
          <div className="lg:col-span-4 space-y-6">
            <span className="block text-[0.75rem] font-semibold tracking-[0.1em] text-[#0D7377] uppercase">
              почему мы так работаем
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1D23] leading-tight font-sans">
              Стандарты белого и защищенного аутсорсинга
            </h2>
            <div className="w-20 h-1 bg-[#C06C4C] rounded-full" />
            
            <p className="text-[#6D7180] text-sm leading-relaxed">
              Мы верим, что спокойствие руководителя строится на прозрачных регламентах. У нас нет скрытых надбавок, некомпетентных фрилансеров или непредсказуемых поломок. Каждый бизнес-процесс клиента застрахован и находится под контролем двух независимых методологов.
            </p>

            <div className="pt-2">
              <button
                onClick={onLearnMoreClick}
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#C06C4C] transition-luxury"
                aria-label="Подробнее об условиях обслуживания"
              >
                <span>Подробнее об условиях обслуживания</span>
                <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Block: 4 grid cards styled as requested */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {contentData.standards.map((standard, idx) => {
              // Alternate copper edge check
              const hasCopperEdge = idx === 1 || idx === 3;
              return (
                <div
                  key={idx}
                  className={`card-premium relative overflow-hidden flex flex-col justify-between ${
                    hasCopperEdge ? 'card-copper-edge' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0D7377]/10 flex items-center justify-center">
                      {getIcon(standard.iconName)}
                    </div>
                    <h3 className="font-bold text-base text-[#1A1D23] tracking-tight hover:text-[#0D7377] transition-all">
                      {standard.title}
                    </h3>
                    <p className="text-xs text-[#6D7180] leading-relaxed">
                      {standard.description}
                    </p>
                  </div>

                  {/* Tiny design accent */}
                  <div className="absolute right-3 bottom-3 text-black/5 font-mono text-[4rem] font-extrabold select-none pointer-events-none">
                    0{idx + 1}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
