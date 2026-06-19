import React from 'react';
import { ArrowRight, CheckCircle, Flame, ShieldAlert, Sparkles } from 'lucide-react';
import { contentData } from '../data';

interface HeroProps {
  onCtaClick: () => void;
  onSecondaryCtaClick: () => void;
}

export default function Hero({ onCtaClick, onSecondaryCtaClick }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative pt-[120px] pb-16 lg:pt-[160px] lg:pb-24 bg-[#E8F5F4] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & Badges & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-left animate-fade-in-up">
            
            {/* Top Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0D7377]/10 text-[#0D7377] rounded-full text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#C06C4C]" />
              <span>Официальный стандарт ведения бизнеса 2026</span>
            </div>

            {/* Title */}
            <h1 className="text-[#1A1D23] font-bold tracking-tight leading-[1.1] font-sans text-4xl sm:text-5xl lg:text-6xl">
              {contentData.general.tagline}
            </h1>

            {/* Subtext */}
            <p className="text-[#6D7180] font-normal text-lg lg:text-xl leading-relaxed max-w-2xl">
              {contentData.general.positioning}
            </p>

            {/* Key Advantages block: 3 elegant badges in thin rounded caps */}
            <div className="flex flex-wrap gap-3">
              {contentData.advantages.map((adv, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-2 bg-[#0D7377]/10 text-[#0D7377] rounded-full px-4 py-1.5 text-xs font-medium border border-[#0D7377]/5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C06C4C]" />
                  <span>{adv}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={onCtaClick}
                className="btn-primary flex items-center justify-center gap-2 group text-sm"
              >
                <span>Оставить заявку на экспресс-аудит</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onSecondaryCtaClick}
                className="btn-secondary text-sm"
              >
                Подробнее об ИТ-аутсорсинге
              </button>
            </div>

          </div>

          {/* Right Column: High-end custom abstract inline SVG illustrations in copper and turquoise */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Abstract Waves & Circles inside a beautiful floating container */}
            <div className="relative w-full max-w-[420px] aspect-square rounded-3xl bg-white/40 border border-white/60 p-4 transition-all duration-300 hover:scale-[1.01]">
              
              {/* Soft abstract graphic background with dynamic mesh wave curves */}
              <svg 
                viewBox="0 0 400 400" 
                className="w-full h-full drop-shadow-sm"
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Turquoise mesh wave 1 */}
                <path 
                  d="M10 280 C 120 380, 280 200, 390 320" 
                  stroke="#0D7377" 
                  strokeWidth="2.5" 
                  strokeLinecap="round"
                  strokeDasharray="4 4"
                  opacity="0.8"
                />
                
                {/* Thick copper smooth wave */}
                <path 
                  d="M30 140 C 130 50, 230 320, 370 210" 
                  stroke="#C06C4C" 
                  strokeWidth="4" 
                  strokeLinecap="round"
                  opacity="0.95"
                />

                {/* Primary turquoise solid curved wave */}
                <path 
                  d="M20 220 C 150 180, 180 340, 380 180" 
                  stroke="#0D7377" 
                  strokeWidth="5.5" 
                  strokeLinecap="round"
                />

                {/* Thin golden copper auxiliary wave */}
                <path 
                  d="M10 80 C 120 180, 280 40, 390 140" 
                  stroke="#C06C4C" 
                  strokeWidth="1.5" 
                  opacity="0.6"
                />

                {/* Beautiful central brand badge or circular indicators */}
                <circle cx="200" cy="200" r="48" fill="#FFFFFF" stroke="#0D7377" strokeWidth="2" />
                <circle cx="200" cy="200" r="40" fill="#E8F5F4" />
                
                {/* Icon marker inside SVG */}
                <path 
                  d="M192 200 L198 206 L210 194" 
                  stroke="#0D7377" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />

                {/* Additional floating architectural graphic elements (No photo, purely luxury design accents) */}
                <circle cx="80" cy="110" r="12" fill="#C06C4C" opacity="0.15" />
                <circle cx="340" cy="280" r="16" fill="#0D7377" opacity="0.12" />
                <rect x="290" y="80" width="24" height="24" rx="6" stroke="#0D7377" strokeWidth="1.5" strokeDasharray="3 3" transform="rotate(15 290 80)" />
                <rect x="60" y="270" width="30" height="30" rx="8" stroke="#C06C4C" strokeWidth="2" transform="rotate(-30 60 270)" />
              </svg>

              {/* Floaters with text for authentic professional look */}
              <div className="absolute top-6 left-6 bg-white/95 border border-[#1A1D23]/5 rounded-2xl p-3.5 shadow-lg max-w-[170px] transform -rotate-2">
                <span className="text-[10px] font-bold text-[#0D7377] uppercase block">ИТ-Поддержка</span>
                <span className="text-xs font-semibold text-[#1A1D23] mt-0.5 block leading-normal">
                  Мониторинг сети 24/7/365 без сбоев.
                </span>
              </div>

              <div className="absolute bottom-8 right-4 bg-white/95 border border-[#1A1D23]/5 rounded-2xl p-3.5 shadow-lg max-w-[180px] transform rotate-1">
                <span className="text-[10px] font-bold text-[#C06C4C] uppercase block">Бухгалтерия</span>
                <span className="text-xs font-semibold text-[#1A1D23] mt-0.5 block leading-normal">
                  Материальная ответственность по договору.
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Decorative thin copper line separating hero block from the next section */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C06C4C]/35 to-transparent z-10" />
    </section>
  );
}
