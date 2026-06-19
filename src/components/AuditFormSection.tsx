import React, { useState } from 'react';
import { Send, FileCheck, CheckCircle2, PhoneCall, HelpCircle, FileText, ArrowRight } from 'lucide-react';

interface AuditFormSectionProps {
  formRef: React.RefObject<HTMLFormElement | null>;
  selectedAction: string;
  setSelectedAction: (action: string) => void;
}

export default function AuditFormSection({ formRef, selectedAction, setSelectedAction }: AuditFormSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsLoading(true);

    // Simulate server side submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 850);
  };

  const currentDetails = () => {
    switch (selectedAction) {
      case 'audit':
        return {
          title: 'Заявка на бесплатный экспресс-аудит 1С',
          desc: 'Специалист свяжется с вами, согласует время проведения экспресс-анализа вашей базы 1С на наличие ошибок и налоговых рисков.',
          badge: 'проверка 1С бесплатно'
        };
      case 'it-audit':
        return {
          title: 'Аудит ИТ-инфраструктуры',
          desc: 'Проанализируем защищенность ваших серверов, скорость локальной сети и стабильность работы сисадмина. Выдадим план модернизации.',
          badge: 'ИТ-аудит'
        };
      case 'blog':
        return {
          title: 'Получить полную статью блога директора',
          desc: 'Отправим вам разбор «5 признаков того, что ваш сисадмин имитирует работу» в формате PDF на указанный номер в мессенджере.',
          badge: 'материалы директора'
        };
      case 'download':
        return {
          title: 'Скачать чек-лист по 54-ФЗ в 2026 году',
          desc: 'Полезная памятка для розницы по безопасной работе с маркированными товарами на кассах. Защитите бизнес от штрафов.',
          badge: 'чек-лист розница 2026'
        };
      default:
        return {
          title: 'Получить профессиональную консультацию',
          desc: 'Расскажите о вашей задаче. Ведущий методолог свяжется с вами в течение 15 минут для подробного разбора деталей.',
          badge: 'консультация'
        };
    }
  };

  const details = currentDetails();

  return (
    <section id="consultation" className="py-20 bg-[#FAF7F2] relative">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C06C4C]/25 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left information column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="block text-[0.75rem] font-semibold tracking-[0.1em] text-[#0D7377] uppercase">
              обратная связь без калькуляторов и навязывания услуг
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1D23] tracking-tight">
              Обсудить задачу с экспертом СистемБит
            </h2>
            <p className="text-[#6D7180] text-sm leading-relaxed">
              Мы не верим в универсальные автоматические расчеты стоимости, которые никогда не совпадают с реальностью. Мы верим в профессиональный конструктивный диалог.
            </p>

            <div className="space-y-4">
              <div className="flex gap-3 p-4 bg-white rounded-2xl border border-black/5">
                <div className="p-2 rounded-xl bg-[#0D7377]/10 shrink-0">
                  <PhoneCall className="w-5 h-5 text-[#0D7377]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A1D23]">Время работы</h4>
                  <p className="text-xs text-[#6D7180] mt-0.5">Инженеры дежурят круглосуточно. Отдел продаж и бухгалтерия: Пн-Пт с 09:00 до 18:00 по Мск.</p>
                </div>
              </div>

              <div className="flex gap-3 p-4 bg-white rounded-2xl border border-black/5">
                <div className="p-2 rounded-xl bg-[#C06C4C]/10 shrink-0">
                  <FileText className="w-5 h-5 text-[#C06C4C]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1A1D23]">Политика «бизнеса по-белому»</h4>
                  <p className="text-xs text-[#6D7180] mt-0.5">Гарантируем полную конфиденциальность переданных данных на этапе пресейла и бесплатного экспресс-аудита.</p>
                </div>
              </div>
            </div>
            
            {/* Action buttons list */}
            <div className="pt-2">
              <div className="text-xs font-bold text-[#1A1D23] uppercase mb-3">Выберите тему обращения:</div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'general', label: 'Общая консультация' },
                  { id: 'audit', label: 'Бесплатный аудит 1С' },
                  { id: 'it-audit', label: 'ИТ-аудит' },
                  { id: 'download', label: 'Чек-лист 54-ФЗ' },
                ].map((act) => (
                  <button
                    key={act.id}
                    onClick={() => {
                      setSelectedAction(act.id);
                      setIsSubmitted(false);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-luxury ${
                      selectedAction === act.id
                        ? 'border-[#0D7377] bg-[#0D7377]/10 text-[#0D7377]'
                        : 'border-[#1A1D23]/10 bg-white text-[#6D7180] hover:text-[#0D7377]'
                    }`}
                  >
                    {act.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form column with custom styling parameters */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-[#1A1D23]/6 shadow-[0_20px_50px_rgba(26,29,35,0.06)]">
            
            {isSubmitted ? (
              /* Success replaces content with "Спасибо!" and a copper icon */
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-[#C06C4C]/10 flex items-center justify-center mx-auto">
                  {/* Copper check mark icon */}
                  <CheckCircle2 className="w-10 h-10 text-[#C06C4C]" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-[#1A1D23]">Спасибо за обращение!</h3>
                  <p className="text-[#6D7180] text-sm max-w-md mx-auto leading-relaxed">
                    Ваша заявка по теме <span className="font-semibold text-[#0D7377]">«{details.title}»</span> принята в систему SLA-обработки. 
                    Дежурный консультант свяжется с вами в течение 15 минут.
                  </p>
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setName('');
                      setPhone('');
                      setCompany('');
                      setComment('');
                    }}
                    className="btn-copper text-xs"
                  >
                    Отправить другое обращение
                  </button>
                </div>
              </div>
            ) : (
              /* Actual Form */
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                
                {/* Dynamically configured badge & header info */}
                <div className="pb-4 border-b border-black/5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0D7377]/10 text-[#0D7377] rounded-full text-[10px] font-bold uppercase tracking-wider mb-2">
                    {details.badge}
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1D23] tracking-tight">{details.title}</h3>
                  <p className="text-xs text-[#6D7180] mt-1 leading-relaxed">{details.desc}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name input */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-name" className="block text-xs font-bold text-[#1A1D23] uppercase tracking-wider">
                      Контактное лицо <span className="text-[#C06C4C]">*</span>
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Иван Смирнов"
                      className="w-full bg-white border 1.5px solid rgba(26,29,35,0.10) rounded-xl px-4 py-3 text-sm font-medium text-[#1A1D23] outline-none transition-luxury focus:border-[#0D7377] focus:ring-4 focus:ring-[#0D7377]/15"
                    />
                  </div>

                  {/* Phone input */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-phone" className="block text-xs font-bold text-[#1A1D23] uppercase tracking-wider">
                      Номер телефона <span className="text-[#C06C4C]">*</span>
                    </label>
                    <input
                      id="form-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+7 (999) 000-00-00"
                      className="w-full bg-white border 1.5px solid rgba(26,29,35,0.10) rounded-xl px-4 py-3 text-sm font-medium text-[#1A1D23] outline-none transition-luxury focus:border-[#0D7377] focus:ring-4 focus:ring-[#0D7377]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {/* Company Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-company" className="block text-xs font-bold text-[#1A1D23] uppercase tracking-wider">
                      Название компании / Отрасль
                    </label>
                    <input
                      id="form-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="ООО «Вектор» — оптовая торговля"
                      className="w-full bg-white border 1.5px solid rgba(26,29,35,0.10) rounded-xl px-4 py-3 text-sm font-medium text-[#1A1D23] outline-none transition-luxury focus:border-[#0D7377] focus:ring-4 focus:ring-[#0D7377]/15"
                    />
                  </div>

                  {/* Comment */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-comment" className="block text-xs font-bold text-[#1A1D23] uppercase tracking-wider">
                      Какая задача стоит / Комментарий
                    </label>
                    <textarea
                      id="form-comment"
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Например: У нас 15 рабочих мест, бухгалтерия частично на аутсорсинге, хотим перевести в одно окно и настроить выезд сисадмина."
                      className="w-full bg-white border 1.5px solid rgba(26,29,35,0.10) rounded-xl px-4 py-3 text-sm font-medium text-[#1A1D23] outline-none transition-luxury focus:border-[#0D7377] focus:ring-4 focus:ring-[#0D7377]/15 resize-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full sm:w-auto btn-primary flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                        <span>Отправка...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 shrink-0" />
                        <span>Отправить запрос</span>
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-[#6D7180] leading-relaxed text-center sm:text-left">
                    Нажимая кнопку, вы соглашаетесь с условиями обработки персональных данных и регламентом SLA ФЗ-152.
                  </p>
                </div>

              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
