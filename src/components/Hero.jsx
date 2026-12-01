import React from 'react';
import { Play, ArrowUpRight } from 'lucide-react';
import {
  AdobeLogo,
  SquareLogo,
  OnePasswordLogo,
  NBALogo,
  MotiveLogo,
  CheckrLogo,
  TwilioLogo,
  BroadcomLogo,
  SendosoLogo,
  BrexLogo,
  UnivisionLogo,
} from './BrandLogos';

export default function Hero({ onOpenDemo }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#000000] text-white overflow-hidden">
      
      {/* Background glow behind laptop stage */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[480px] h-[480px] bg-gradient-to-l from-[#FF5C38]/25 via-[#FF3366]/15 to-transparent blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Hero Headline & Subhead */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-white mb-6">
            Captivate &amp; Convert
          </h1>
          <p className="text-base sm:text-lg text-white/70 max-w-xl mx-auto font-normal leading-relaxed mb-8">
            A webinar platform designed for marketers to host<br className="hidden sm:inline" /> jaw-dropping experiences that drive revenue.
          </p>

          {/* Action Buttons: Demo & How it works */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={onOpenDemo}
              className="px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#4E6DF7] hover:bg-[#3D5DE8] transition-all duration-200 shadow-lg shadow-[#4E6DF7]/30"
            >
              Demo
            </button>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium text-white/90 bg-transparent hover:bg-white/5 border border-white/20 transition-all duration-200"
            >
              <Play size={10} className="fill-white" />
              <span>How it works</span>
            </a>
          </div>
        </div>

        {/* Hero Floating Studio Stage Video Card */}
        <div className="relative max-w-4xl mx-auto mb-24">
          
          {/* Dark Laptop / Screen Base Frame */}
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#0E0E12] shadow-2xl">
            
            {/* Live Video Presentation Screen */}
            <div className="relative aspect-[16/9.5] w-full overflow-hidden bg-black">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1600&q=80"
                alt="Welcome Host Presenter"
                className="w-full h-full object-cover object-center brightness-95"
              />

              {/* Vignette Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />

              {/* Glowing Spiral Emblem (Top-Left) */}
              <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-20">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#E5F973] flex items-center justify-center p-2.5 shadow-lg shadow-[#E5F973]/20">
                  <div className="w-4 h-4 rounded-full bg-[#0E0E12]" />
                </div>
              </div>

              {/* Exact High-Contrast Serif: "Launch day" */}
              <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 z-20">
                <div className="font-serif leading-[0.88] tracking-tight text-[#F4F1D6] drop-shadow-xl">
                  <span className="block text-5xl sm:text-7xl md:text-8xl font-normal italic">
                    Launch
                  </span>
                  <span className="block text-5xl sm:text-7xl md:text-8xl font-normal italic">
                    day
                  </span>
                </div>
              </div>

              {/* Bottom Right: LEARN MORE Pill */}
              <div className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10 z-20">
                <button
                  onClick={onOpenDemo}
                  className="px-5 py-2.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-[#F4F1D6] bg-black/40 hover:bg-black/70 border border-[#F4F1D6]/40 backdrop-blur-md transition-all duration-200"
                >
                  LEARN MORE
                </button>
              </div>

            </div>

          </div>

          {/* Laptop Base Stand Hint */}
          <div className="w-3/4 mx-auto h-3 bg-[#1A1A22] rounded-b-xl border-x border-b border-white/10 shadow-lg" />
        </div>

        {/* ============================================================== */}
        {/* Social Proof: World-class teams are upgrading to Welcome       */}
        {/* Exactly matching media_1794831173913_ae567adf.png              */}
        {/* ============================================================== */}
        <div className="border-t border-white/10 pt-16 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: Heading, Subtitle & Attendance Rate Stat */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight leading-[1.15]">
                World-class teams<br />are upgrading to<br />Welcome
              </h2>
              
              <p className="text-xs sm:text-sm text-white/50 max-w-sm leading-relaxed">
                Companies are ditching legacy platforms for the ability to deliver an engaging experience at every level.
              </p>

              {/* 66% Attendance Rate */}
              <div className="pt-4 space-y-1.5">
                <div className="flex items-center gap-2 text-white text-2xl sm:text-3xl font-normal tracking-tight">
                  <ArrowUpRight size={24} className="text-[#10B981] stroke-[3]" />
                  <span>66% attendance rate</span>
                </div>
                <p className="text-xs text-white/40 pl-8">
                  avg attendance for Welcome customers
                </p>
              </div>
            </div>

            {/* Right: 2 Distinct Columns of Vector Brand Logos with Top & Bottom Fade Mask */}
            <div className="lg:col-span-7 relative">
              
              {/* Fade Gradient Masks for that infinite studio ticker feel */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#000000] to-transparent z-10" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#000000] to-transparent z-10" />

              {/* Logos Grid */}
              <div className="grid grid-cols-2 gap-x-12 sm:gap-x-16 py-4 items-center">
                
                {/* Column 1 */}
                <div className="space-y-8 sm:space-y-9 flex flex-col justify-center">
                  <AdobeLogo className="h-6" />
                  <SquareLogo className="h-6" />
                  <OnePasswordLogo className="h-6" />
                  <NBALogo className="h-7" />
                  <AdobeLogo className="h-6" />
                  <MotiveLogo className="h-7" />
                </div>

                {/* Column 2 */}
                <div className="space-y-8 sm:space-y-9 flex flex-col justify-center">
                  <OnePasswordLogo className="h-6 opacity-40 sm:opacity-50" />
                  <CheckrLogo className="h-6" />
                  <TwilioLogo className="h-6" />
                  <BroadcomLogo className="h-6" />
                  <SendosoLogo className="h-6" />
                  <BrexLogo className="h-6" />
                  <UnivisionLogo className="h-6" />
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
