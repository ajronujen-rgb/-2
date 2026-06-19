import React from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, FileText, Shield, ExternalLink } from 'lucide-react';
import { contentData } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="app-footer" className="bg-[#FAF7F2] text-[#1A1D23] pt-16 pb-12 relative overflow-hidden">
      
      {/* Subtle copper gradient line decorative banner */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C06C4C]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Upper grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-[#1A1D23]/10">
          
          {/* Logo & B2B description */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#0D7377] flex items-center justify-center text-white font-extrabold text-sm">
                СБ
              </div>
              <div>
                <span className="text-lg font-bold text-[#1A1D23] tracking-tight block">
                  {contentData.general.name}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-[#6D7180] font-bold block -mt-1">
                  бизнес по-белому
                </span>
              </div>
            </div>

            <p className="text-xs text-[#6D7180] leading-relaxed max-w-sm">
              Комплексный Б2Б-сопровождение растущего бизнеса. Профессиональное администрирование серверов, ведение бухгалтерского учета по стандартам Минфина и настройка касс по 54-ФЗ.
            </p>

            {/* Social Channels with outline custom SVGs */}
            <div className="flex items-center gap-3 pt-2">
              {/* Telegram SVG line */}
              <a
                href="https://t.me/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#1A1D23]/10 hover:border-[#0D7377] hover:bg-[#0D7377]/10 flex items-center justify-center text-[#6D7180] hover:text-[#0D7377] transition-luxury"
                aria-label="Наш канал в Telegram"
              >
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M21 5L2 12.5L9 15L19 8L11 16 L11 21 L15 17.5 L19 20 L21 5Z" />
                </svg>
              </a>

              {/* VK SVG line */}
              <a
                href="https://vk.com/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#1A1D23]/10 hover:border-[#C06C4C] hover:bg-[#C06C4C]/10 flex items-center justify-center text-[#6D7180] hover:text-[#C06C4C] transition-luxury"
                aria-label="Наша группа ВКонтакте"
              >
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M17 2H7C4.23858 2 2 4.23858 2 7V17C2 19.7614 4.23858 22 7 22H17C19.7614 22 22 19.7614 22 17V7C22 4.23858 19.7614 2 17 2Z" />
                  <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" />
                  <path d="M17.5 6.51L17.51 6.498" />
                </svg>
              </a>
            </div>
          </div>

          {/* Dynamic tabs mapping columns */}
          {contentData.navigation.map((tab) => (
            <div key={tab.id} className="lg:col-span-2 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#0D7377]">
                {tab.label}
              </h4>
              <ul className="space-y-2.5">
                {tab.links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href="#consultation"
                      className="text-xs text-[#6D7180] hover:text-[#0D7377] transition-luxury flex items-center gap-1 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#C06C4C] opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span>{link.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Quick Contacts column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#C06C4C]">
              Контакты
            </h4>
            <div className="space-y-3.5 text-xs text-[#6D7180]">
              <a href="tel:+74950000000" className="flex items-center gap-2 hover:text-[#0D7377] transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#0D7377]" />
                <span>+7 (495) 120-77-50</span>
              </a>

              <a href="mailto:info@systembit.ru" className="flex items-center gap-2 hover:text-[#0D7377] transition-colors">
                <Mail className="w-3.5 h-3.5 text-[#0D7377]" />
                <span>info@systembit.ru</span>
              </a>

              <div className="flex gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#0D7377] shrink-0 mt-0.5" />
                <span>Москва, ул. Нижняя Красносельская, д. 40/12, корп. 2, БЦ «Новь»</span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower row: Legal metadata and compliance */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-[11px] text-[#6D7180] text-center lg:text-left space-y-1">
            <p>© {currentYear} {contentData.general.name} — Комплексный аутсорсинг ИТ, 1С и касс.</p>
            <p className="font-mono text-[10px]">
              ООО «СИСТЕМБИТ» • ОГРН 1157746194200 • ИНН 7701402280 • КПП 770101001
            </p>
            <p>
              Лицензия сертифицированного партнера 1С №45281-М. Авторизованный сервисный центр АТОЛ №882.
            </p>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-[#6D7180] flex-wrap justify-center">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-[#0D7377]" />
              <span>Безопасный хостинг 152-ФЗ</span>
            </span>
            <a href="#consultation" className="hover:text-[#0D7377] transition-colors">
              Политика конфиденциальности
            </a>
            <a href="#consultation" className="hover:text-[#0D7377] transition-colors">
              Регламент SLA и ответственности
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
