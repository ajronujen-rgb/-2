import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ArrowRight, Phone, MessageSquare, ShieldCheck, Clock, Award, Briefcase, FileText } from 'lucide-react';
import { contentData, MegaMenuTab, MenuItemLink } from '../data';

interface HeaderProps {
  onPromoClick: (actionType: string) => void;
  onContactFormFocus: () => void;
}

export default function Header({ onPromoClick, onContactFormFocus }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileExpandedTab, setMobileExpandedTab] = useState<string | null>(null);

  // Monitor scroll for glass / blur styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getTabIcon = (tabId: string) => {
    switch (tabId) {
      case '1c-accounting':
        return <Briefcase className="w-5 h-5 text-[#0D7377]" />;
      case 'it-support':
        return <Clock className="w-5 h-5 text-[#0D7377]" />;
      case 'kassa-trade':
        return <ShieldCheck className="w-5 h-5 text-[#0D7377]" />;
      default:
        return <Award className="w-5 h-5 text-[#0D7377]" />;
    }
  };

  const getLinkIcon = (title: string) => {
    if (title.includes("Бухгалтер") || title.includes("учет")) {
      return <FileText className="w-5 h-5 text-[#C06C4C] group-hover:text-[#0D7377] transition-colors duration-200" />;
    }
    if (title.includes("1С") || title.includes("настройка")) {
      return <Award className="w-5 h-5 text-[#0D7377] group-hover:text-[#C06C4C] transition-colors duration-200" />;
    }
    if (title.includes("касс") || title.includes("Честный") || title.includes("Маркировка")) {
      return <ShieldCheck className="w-5 h-5 text-[#0D7377] group-hover:text-[#C06C4C] transition-colors duration-200" />;
    }
    return <Clock className="w-5 h-5 text-[#C06C4C] group-hover:text-[#0D7377] transition-colors duration-200" />;
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF7F2]/90 backdrop-blur-md shadow-md border-b border-black/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Title */}
          <a href="#" className="flex items-center gap-3 group focus-visible:ring-4 focus-visible:ring-[#0D7377]/25 outline-none rounded-lg" aria-label="СистемБит Главная">
            <div className="w-10 h-10 rounded-full bg-[#0D7377] flex items-center justify-center text-white font-extrabold text-lg shadow-sm transition-transform group-hover:scale-105">
              СБ
            </div>
            <div>
              <span className="text-xl font-bold text-[#1A1D23] font-sans tracking-tight block">
                {contentData.general.name}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[#6D7180] font-semibold block -mt-1">
                бизнес по-белому
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {contentData.navigation.map((tab) => (
              <div
                key={tab.id}
                className="relative"
                onMouseEnter={() => setActiveTab(tab.id)}
                onMouseLeave={() => setActiveTab(null)}
              >
                <button
                  aria-expanded={activeTab === tab.id}
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-luxury flex items-center gap-1.5 outline-none focus-visible:ring-4 focus-visible:ring-[#0D7377]/25 ${
                    activeTab === tab.id
                      ? 'text-[#0D7377] bg-[#0D7377]/5'
                      : 'text-[#1A1D23] hover:text-[#0D7377]'
                  }`}
                >
                  {tab.label}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeTab === tab.id ? 'rotate-180 text-[#0D7377]' : 'text-[#6D7180]'}`} />
                </button>

                {/* Desktop Mega Menu Dropdown */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[680px] transition-all duration-300 pointer-events-none ${
                    activeTab === tab.id
                      ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                      : 'opacity-0 -translate-y-2 scale-95'
                  }`}
                >
                  <div className="bg-white rounded-2xl border border-[#1A1D23]/6 shadow-[0_20px_60px_rgba(26,29,35,0.08)] overflow-hidden grid grid-cols-5">
                    
                    {/* Left side: List of services */}
                    <div className="col-span-3 p-6 bg-[#FAF7F2]/50 border-r border-[#1A1D23]/5">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-[#0D7377] mb-4">
                        Услуги и решения
                      </div>
                      <div className="space-y-4">
                        {tab.links.map((link, idx) => (
                          <a
                            key={idx}
                            href="#consultation"
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveTab(null);
                              onContactFormFocus();
                            }}
                            className="group block p-2 rounded-xl hover:bg-white transition-luxury"
                          >
                            <div className="flex gap-3">
                              <div className="p-2 rounded-lg bg-[#0D7377]/5 group-hover:bg-[#0D7377]/10 shrink-0 transition-colors">
                                {getLinkIcon(link.title)}
                              </div>
                              <div>
                                <span className="font-semibold text-sm text-[#1A1D23] group-hover:text-[#0D7377] transition-colors block">
                                  {link.title}
                                </span>
                                {link.description && (
                                  <span className="text-xs text-[#6D7180] block mt-0.5 leading-snug">
                                    {link.description}
                                  </span>
                                )}
                              </div>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Right side: Promo box with copper / light turquoise accents */}
                    <div className="col-span-2 p-6 flex flex-col justify-between bg-white">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[#C06C4C] mb-3">
                          {tab.promo.buttonText ? "Акцент месяца" : "Принцип работы"}
                        </div>
                        <h4 className="font-bold text-base text-[#1A1D23] leading-tight mb-2">
                          {tab.promo.title}
                        </h4>
                        <div className={`${!tab.promo.buttonText ? "border-l-2 border-[#C06C4C] pl-3 italic text-xs py-1 my-2 bg-[#FAF7F2] p-2.5 rounded-r-xl" : ""}`}>
                          <p className={`text-xs text-[#6D7180] leading-relaxed ${tab.promo.buttonText ? "mb-4" : ""}`}>
                            {tab.promo.description}
                          </p>
                        </div>
                      </div>

                      {tab.promo.buttonText ? (
                        <button
                          onClick={() => {
                            setActiveTab(null);
                            onPromoClick(tab.promo.actionType);
                          }}
                          className="group w-full py-2.5 px-4 rounded-full border border-[rgba(13,115,119,0.35)] text-[#0D7377] font-semibold text-xs hover:bg-[#0D7377]/5 transition-luxury flex items-center justify-between"
                        >
                          <span>{tab.promo.buttonText}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-200" />
                        </button>
                      ) : (
                        <div className="pt-2 border-t border-[#1A1D23]/5 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C06C4C]" />
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#C06C4C]">
                            Официальное кредо
                          </span>
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </nav>

          {/* Contact Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+74950000000"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[#1A1D23] hover:text-[#0D7377] font-semibold text-sm transition-luxury"
            >
              <Phone className="w-4 h-4 text-[#C06C4C]" />
              <span>+7 (495) 120-77-50</span>
            </a>
            
            <button
              onClick={onContactFormFocus}
              className="px-6 py-2.5 rounded-full bg-[#0D7377] hover:bg-[#095B5E] text-white font-medium text-xs transition-luxury shadow-[0_8px_20px_rgba(13,115,119,0.2)] hover:scale-[1.02]"
            >
              Связаться с нами
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-full hover:bg-black/5 text-[#1A1D23] transition-luxury outline-none focus-visible:ring-4 focus-visible:ring-[#0D7377]/25"
            aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-[72px] bg-[#FAF7F2] z-40 lg:hidden overflow-y-auto transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-4 space-y-4">
          <div className="text-xs font-bold text-[#6D7180] tracking-widest uppercase px-3 pb-2 border-b border-[#1A1D23]/5">
            РАЗДЕЛЫ И УСЛУГИ
          </div>

          {contentData.navigation.map((tab) => {
            const isExpanded = mobileExpandedTab === tab.id;
            return (
              <div key={tab.id} className="bg-white rounded-xl overflow-hidden border border-black/5">
                <button
                  onClick={() => setMobileExpandedTab(isExpanded ? null : tab.id)}
                  className="w-full px-4 py-3.5 flex items-center justify-between font-bold text-[#1A1D23] text-sm hover:bg-[#0D7377]/5 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    {getTabIcon(tab.id)}
                    {tab.label}
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-[#0D7377]' : ''}`} />
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 bg-[#FAF7F2]/40 divide-y divide-black/5">
                    {tab.links.map((link, idx) => (
                      <a
                        key={idx}
                        href="#consultation"
                        onClick={() => {
                          setIsOpen(false);
                          onContactFormFocus();
                        }}
                        className="block py-3 group"
                      >
                        <div className="font-semibold text-xs text-[#1A1D23] group-hover:text-[#0D7377]">
                          {link.title}
                        </div>
                        {link.description && (
                          <div className="text-[11px] text-[#6D7180] mt-1 leading-snug">
                            {link.description}
                          </div>
                        )}
                      </a>
                    ))}

                    {/* Promo item in Mobile */}
                    <div className="mt-2 pt-4 bg-[#E8F5F4]/70 p-3 rounded-lg border border-[#0D7377]/10">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#C06C4C] block mb-1">
                        Рекомендуем
                      </span>
                      <span className="font-bold text-xs text-[#1A1D23] block leading-tight">
                        {tab.promo.title}
                      </span>
                      <p className="text-[11px] text-[#6D7180] mt-1 mb-2 leading-relaxed">
                        {tab.promo.description}
                      </p>
                      {tab.promo.buttonText ? (
                        <button
                          onClick={() => {
                            setIsOpen(false);
                            onPromoClick(tab.promo.actionType);
                          }}
                          className="text-xs font-bold text-[#0D7377] flex items-center gap-1 group/btn"
                        >
                          <span>{tab.promo.buttonText}</span>
                          <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      ) : (
                        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-[#C06C4C]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C06C4C]" />
                          <span>Принцип работы</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Mobile contacts container */}
          <div className="bg-white p-4 rounded-xl space-y-3.5 border border-black/5">
            <div className="text-[10px] uppercase tracking-wider text-[#C06C4C] font-semibold">
              Контактная линия
            </div>
            <a href="tel:+74950000000" className="flex items-center gap-2 text-sm font-bold text-[#1A1D23] hover:text-[#0D7377]">
              <Phone className="w-4 h-4 text-[#0D7377]" />
              <span>+7 (495) 120-77-50</span>
            </a>
            <p className="text-xs text-[#6D7180]">
              Офис в Москве: ул. Нижняя Красносельская, д. 40/12, корп. 2, БЦ «Новь»
            </p>
            <button
              onClick={() => {
                setIsOpen(false);
                onContactFormFocus();
              }}
              className="w-full btn-primary py-3 text-sm flex items-center justify-center gap-2"
            >
              Отправить заявку
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
