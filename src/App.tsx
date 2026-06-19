import React, { useRef, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import B2BServicesTab from './components/B2BServicesTab';
import Standards from './components/Standards';
import Partners from './components/Partners';
import AuditFormSection from './components/AuditFormSection';
import Footer from './components/Footer';
import { Sparkles, MessageSquare, ShieldCheck, ChevronDown, ChevronUp, Clock, FileCheck, HelpCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

export default function App() {
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedAction, setSelectedAction] = useState('general');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handlePromoClick = (actionType: string) => {
    setSelectedAction(actionType);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const firstInput = document.getElementById('form-name');
      if (firstInput) {
        firstInput.focus();
      }
    }, 150);
  };

  const handleCtaClick = () => {
    handlePromoClick('audit');
  };

  const handleSecondaryCtaClick = () => {
    handlePromoClick('it-audit');
  };

  const handleLearnMoreClick = () => {
    handlePromoClick('general');
  };

  const faqs: FaqItem[] = [
    {
      question: "Как быстро дежурный системный администратор реагирует на заявку по SLA?",
      answer: "Время реакции дежурного инженера жестко регламентировано договором и не превышает 15 минут. Если инцидент критический (упал сервер, зависли кассы во время маркировки, не бьются чеки), работа по устранению начинается немедленно дежурной сменой в нашей тикет-системе 24/7/365."
    },
    {
      question: "Как зафиксирована материальная ответственность за ошибки в бухгалтерском учете?",
      answer: "В договоре обслуживания прямо прописан пункт о нашей 100% материальной ответственности. Если по вине нашего ведущего бухгалтера клиенту выставляется штраф или пени со стороны ФНС, мы полностью компенсируем эти расходы за счет собственного страхового резервного фонда. Все ведение дел осуществляется прозрачно."
    },
    {
      question: "Можем ли мы купить через вас кассовые аппараты, ФН и лицензии 1С без переплат?",
      answer: "Да, безусловно. Будучи официальным сертифицированным партнером фирмы 1С, АТОЛ и Эвотор, мы поставляем всё сертифицированное оборудование, фискальные накопители на 15/36 месяцев и программное обеспечение напрямую по рекомендованным розничным ценам производителей со всей необходимой документацией и сохранением полной гарантии."
    },
    {
      question: "С чего начинается сотрудничество? Нужно ли оплачивать какие-то услуги авансом?",
      answer: "Сотрудничество начинается безопасно для вас. Мы проводим бесплатный экспресс-аудит вашей текущей базы 1С на скрытые риски или первичное обследование вашей ИТ-инфраструктуры/ККТ. На основе этого вы получаете детальный технический отчет с уязвимостями. Только после демонстрации нашей экспертности вы принимаете взвешенное решение о подписании договора обслуживания по фиксированной ставке."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans flex flex-col selection:bg-[#0D7377]/10 selection:text-[#0D7377]">
      
      {/* Target focus styling wrapper & Keyboard support skip link */}
      <a 
        href="#hero" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-[#0D7377] text-white px-4 py-2 rounded-full font-medium text-xs z-50 focus-visible:ring-4 focus-visible:ring-[#0D7377]/30"
      >
        Перейти к контенту
      </a>

      {/* Header component */}
      <Header 
        onPromoClick={handlePromoClick} 
        onContactFormFocus={() => handlePromoClick('general')} 
      />

      {/* Main Container */}
      <main className="flex-grow">
        
        {/* Hero Banner Area */}
        <Hero 
          onCtaClick={handleCtaClick} 
          onSecondaryCtaClick={handleSecondaryCtaClick} 
        />

        {/* Stats Figures */}
        <Stats />

        {/* Dynamic Service Grid Switches */}
        <B2BServicesTab 
          onPromoClick={handlePromoClick} 
          onLeadTrigger={() => handlePromoClick('download')} 
        />

        {/* Standard Regulations (How We Support) */}
        <Standards onLearnMoreClick={handleLearnMoreClick} />

        {/* Certifications and Partner Grid */}
        <Partners />

        {/* Custom B2B FAQ Block with real accordion triggers */}
        <section id="faq" className="py-20 bg-[#FAF7F2] relative">
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C06C4C]/20 to-transparent" />
          
          <div className="max-w-4xl mx-auto px-4 md:px-8">
            
            <div className="text-center mb-14 space-y-3">
              <span className="block text-[0.75rem] font-semibold tracking-[0.1em] text-[#0D7377] uppercase">
                ответы на популярные вопросы бизнеса
              </span>
              <h2 className="text-3xl font-bold text-[#1A1D23] tracking-tight">
                Вопросы перед началом работы
              </h2>
              <p className="text-[#6D7180] text-sm leading-relaxed max-w-2xl mx-auto">
                Получите прямые ответы на важные вопросы без калькуляторов стоимости, скрытых условий и сомнительных тарифов.
              </p>
            </div>

            {/* Accordion List */}
            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div 
                    key={idx}
                    className="border border-[#1A1D23]/6 rounded-2xl overflow-hidden bg-white hover:bg-white/70 transition-colors shadow-[0_4px_20px_rgba(26,29,35,0.02)]"
                  >
                    <button
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full text-left p-6 flex justify-between items-center gap-4 text-[#1A1D23] font-bold text-sm sm:text-base hover:text-[#0D7377] transition-colors outline-none focus-visible:ring-4 focus-visible:ring-[#0D7377]/15"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#C06C4C] shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#6D7180] shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-[#6D7180] leading-relaxed border-t border-[#1A1D23]/5 animate-fade-in-up">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* Lead Audit Booking Area */}
        <AuditFormSection 
          formRef={formRef} 
          selectedAction={selectedAction}
          setSelectedAction={setSelectedAction}
        />

      </main>

      {/* Footer component */}
      <Footer />

    </div>
  );
}
