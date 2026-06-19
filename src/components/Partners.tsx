import React from 'react';
import { contentData } from '../data';
import { Award, CheckCircle, ShieldAlert, FileCheck, Star } from 'lucide-react';

export default function Partners() {
  return (
    <section id="certificates" className="py-20 bg-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="block text-[0.75rem] font-semibold tracking-[0.1em] text-[#0D7377] uppercase">
            официальные Статусы и лицензии
          </span>
          <h2 className="text-3xl font-bold text-[#1A1D23] tracking-tight">
            Авторизованный партнер лидеров рынка
          </h2>
          <p className="text-[#6D7180] text-sm leading-relaxed">
            Наши компетенции подтверждены ведущими разработчиками программных продуктов и производителями контрольно-кассовой техники в России.
          </p>
        </div>

        {/* Certificates & Partners Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {contentData.certificates.map((cert, idx) => {
            return (
              <div
                key={idx}
                className="card-premium relative bg-white flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Styled Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0D7377]/10 text-[#0D7377] rounded-full text-[10px] font-bold uppercase tracking-wider mb-5">
                    <Star className="w-3 h-3 text-[#C06C4C] fill-[#C06C4C]" />
                    <span>Авторизован</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#1A1D23] mb-3 leading-snug">
                    {cert.name}
                  </h3>

                  <p className="text-xs text-[#6D7180] leading-relaxed">
                    {cert.status}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-black/5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0D7377]">
                    Официальный статус
                  </span>
                  <span className="text-[11px] font-mono text-[#6D7180] bg-[#FAF7F2] p-1.5 rounded-md px-3 font-medium">
                    {cert.year}
                  </span>
                </div>

                {/* Left decorative copper line */}
                <div className="absolute top-0 bottom-0 left-0 w-[4px] bg-[#C06C4C]" />
              </div>
            );
          })}
        </div>

        {/* Assurance / B2B note on our B2B White business logic */}
        <div className="mt-12 bg-[#FAF7F2] rounded-2xl border border-black/5 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-[#1A1D23] flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-[#C06C4C]" />
              Проверить юридические сведения
            </h4>
            <p className="text-xs text-[#6D7180] max-w-2xl leading-relaxed">
              Мы ведем полностью прозрачный документооборот. По запросу предоставим выписку из реестра аккредитованных ИТ-компаний Минцифры РФ и лицензионные соглашения с правообладателями.
            </p>
          </div>
          <a
            href="#consultation"
            className="btn-copper text-xs shrink-0"
          >
            Запросить реквизиты
          </a>
        </div>

      </div>
    </section>
  );
}
