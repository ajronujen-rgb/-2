import React, { useState } from 'react';
import { contentData, MegaMenuTab, MenuItemLink } from '../data';
import { ChevronRight, ArrowRight, Star, Briefcase, Cpu, Landmark, Sparkles } from 'lucide-react';

interface B2BServicesTabProps {
  onPromoClick: (actionType: string) => void;
  onLeadTrigger: () => void;
}

export default function B2BServicesTab({ onPromoClick, onLeadTrigger }: B2BServicesTabProps) {
  const tabs = contentData.navigation.filter(tab => tab.id !== 'about-company');
  const [selectedTabId, setSelectedTabId] = useState(tabs[0].id);

  const activeTab = tabs.find(tab => tab.id === selectedTabId) || tabs[0];

  const getServiceTabsIcon = (tabId: string) => {
    switch (tabId) {
      case '1c-accounting':
        return <Landmark className="w-5 h-5" />;
      case 'it-support':
        return <Cpu className="w-5 h-5" />;
      case 'kassa-trade':
        return <Briefcase className="w-5 h-5" />;
      default:
        return <Star className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-[#FAF7F2] relative">
      {/* Decorative top line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C06C4C]/25 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="block text-[0.75rem] font-semibold tracking-[0.1em] text-[#0D7377] uppercase">
            наши компетенции
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1D23] tracking-tight">
            Комплексные B2B решения для вашего бизнеса
          </h2>
          <p className="text-[#6D7180] text-sm leading-relaxed">
            Вам больше не нужно искать разных исполнителей, состыковывать системного администратора с бухгалтером или настраивать интеграции самостоятельно. Мы обеспечиваем полную интеграцию ИТ, учета и ККТ.
          </p>
        </div>

        {/* Tab switchers - Elegant pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => {
            const isSelected = tab.id === selectedTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTabId(tab.id)}
                className={`px-6 py-3 rounded-full font-semibold text-sm transition-luxury flex items-center gap-2.5 outline-none focus-visible:ring-4 focus-visible:ring-[#0D7377]/25 ${
                  isSelected
                    ? 'bg-[#0D7377] text-white shadow-lg shadow-[#0D7377]/20 scale-[1.02]'
                    : 'bg-white text-[#6D7180] hover:text-[#0D7377] border border-[#1A1D23]/5'
                }`}
              >
                {getServiceTabsIcon(tab.id)}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Services List Column */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-black/5 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-black/5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D7377]">
                Спектр услуг раздела
              </span>
              <span className="text-xs text-[#6D7180] font-medium">
                Сертифицировано по регламентам 2026
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeTab.links.map((link, idx) => (
                <div 
                  key={idx} 
                  className="p-5 rounded-2xl bg-[#FAF7F2]/60 hover:bg-[#E8F5F4]/40 border border-[#1A1D23]/5 group transition-luxury"
                >
                  <h4 className="font-bold text-sm text-[#1A1D23] group-hover:text-[#0D7377] transition-colors leading-tight mb-2">
                    {link.title}
                  </h4>
                  <p className="text-xs text-[#6D7180] leading-relaxed">
                    {link.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between flex-wrap gap-4">
              <p className="text-xs text-[#6D7180] max-w-sm">
                * Все услуги осуществляются по договору SLA с полной материальной ответственностью.
              </p>
              <button
                onClick={onLeadTrigger}
                className="group text-sm font-bold text-[#0D7377] flex items-center gap-1 hover:text-[#095B5E] transition-colors"
              >
                <span>Получить детальный разбор в PDF</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
              </button>
            </div>
          </div>

          {/* Right Column: Special Promotion block with lighter backgrounds */}
          <div className="lg:col-span-5 rounded-3xl bg-[#E8F5F4]/60 border border-[#0D7377]/10 p-6 sm:p-8 flex flex-col justify-between">
            
            <div className="space-y-6">
              
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C06C4C]/10 text-[#C06C4C] rounded-full text-[10px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3" />
                <span>Особое предложение</span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1A1D23] tracking-tight leading-snug mb-3">
                  {activeTab.promo.title}
                </h3>
                <p className="text-sm text-[#6D7180] leading-relaxed">
                  {activeTab.promo.description}
                </p>
              </div>

              <div className="p-4 bg-white/80 rounded-2xl border border-black/5 space-y-2">
                <h4 className="text-xs font-bold text-[#1A1D23] uppercase tracking-wider">
                  Что вы получите в итоге:
                </h4>
                <ul className="text-xs text-[#6D7180] space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0D7377]" />
                    <span>Официальное экспертное заключение</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0D7377]" />
                    <span>Выявление скрытых уязвимостей в 1С/ИТ</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0D7377]" />
                    <span>Пошаговые рекомендации без воды</span>
                  </li>
                </ul>
              </div>

            </div>

            <div className="pt-6">
              <button
                onClick={() => onPromoClick(activeTab.promo.actionType)}
                className="w-full btn-primary flex items-center justify-between"
              >
                <span>{activeTab.promo.buttonText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
