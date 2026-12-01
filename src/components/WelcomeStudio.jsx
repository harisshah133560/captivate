import React from 'react';
import { ArrowRight, Check, Plus, MousePointer } from 'lucide-react';

export default function WelcomeStudio({ onOpenDemo }) {
  return (
    <section id="studio" className="bg-[#000000] text-white py-24 sm:py-32 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading */}
        <div className="max-w-4xl mb-16 sm:mb-20">
          <p className="text-xl sm:text-2xl font-normal text-white/70 mb-2">
            Powered by
          </p>
          <div className="font-normal tracking-tighter leading-none">
            <h2 className="text-6xl sm:text-8xl md:text-9xl text-white">
              Welcome
            </h2>
            <h2 className="text-6xl sm:text-8xl md:text-9xl text-white sm:pl-28 md:pl-48">
              Studio
            </h2>
          </div>
        </div>

        {/* Studio Bento Grid */}
        <div className="space-y-6 sm:space-y-8">
          
          {/* Main Card: Drag-n-drop Agenda Builder */}
          <div className="rounded-3xl bg-gradient-to-r from-[#93C5FD]/40 via-[#DDD6FE]/30 to-[#FCA5A5]/40 border border-white/15 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Text */}
              <div className="lg:col-span-4 space-y-3">
                <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
                  Drag-n-drop Agenda Builder
                </h3>
                <p className="text-white/75 text-xs sm:text-sm leading-relaxed">
                  Quickly rearrange your webinar&rsquo;s sequence of actions and instantly generate an agenda that auto-updates as you move actions around.
                </p>
              </div>

              {/* Visual Studio Agenda Preview & Stage */}
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 md:grid-cols-12 rounded-2xl overflow-hidden bg-[#121218] border border-white/15 shadow-2xl">
                  
                  {/* Left: Agenda Editor Panel */}
                  <div className="md:col-span-6 p-4 sm:p-5 space-y-3 border-r border-white/10 text-xs text-white">
                    {/* Header */}
                    <div className="flex items-center gap-2 text-white/90 font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>Doors open</span>
                      <span className="text-[10px] text-white/50">(10 mins | 9:00 - 9:10 AM)</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-[11px] text-white/70">
                      Remember to open doors, press record, and invite speakers to the green room
                    </div>

                    {/* Timeline Item 1 */}
                    <div className="p-2.5 rounded-lg bg-[#1E1E2A] border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-serif italic font-bold text-sm text-[#F4F1D6]">1:30</span>
                        <span className="text-[11px] text-white/90">Countdown timer</span>
                      </div>
                      <span className="text-[10px] text-white/40">Overlay • Edit</span>
                    </div>

                    {/* Timeline Item 2 */}
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-[11px] text-white/70">
                      Add poll when there&rsquo;s 5 minutes left. Remove when there&rsquo;s 1 minute left.
                    </div>

                    {/* Icebreaker */}
                    <div className="p-2 rounded-lg bg-white/5 flex items-center justify-between text-[11px]">
                      <span>Icebreaker: &ldquo;Best pizza in the world?&rdquo;</span>
                      <Plus size={12} className="text-white/50" />
                    </div>

                    {/* Producer Cursor floating */}
                    <div className="relative pt-1">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EA580C] text-white text-[10px] font-bold shadow-lg">
                        <MousePointer size={10} className="fill-white" />
                        <span>Producer</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Stage Screen with Sand Dunes & 1:30 */}
                  <div className="md:col-span-6 relative aspect-[4/3] md:aspect-auto overflow-hidden bg-black flex items-center justify-center">
                    <img
                      src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80"
                      alt="Sand dunes backdrop"
                      className="w-full h-full object-cover brightness-90"
                    />
                    <div className="absolute top-3 left-4 text-xs font-medium text-white/80">
                      Stage
                    </div>
                    {/* Big serif 1:30 on stage */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl sm:text-7xl lg:text-8xl font-serif italic text-[#F4F1D6] drop-shadow-2xl">
                        1:30
                      </span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

          {/* 3 Sub-Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            
            {/* Card 1: Brand customization */}
            <div className="rounded-3xl bg-[#121218] border border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div className="space-y-3 mb-6">
                <h4 className="text-xl font-medium text-white tracking-tight">
                  Brand customization
                </h4>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                  Brand the entire experience including registration pages, emails, backdrops, logo placements, fonts, overlays, and photo booth templates.
                </p>
              </div>

              {/* Mini Brand Palette UI */}
              <div className="rounded-2xl bg-[#1A1A24] p-4 border border-white/10 space-y-3 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#E5F973]" />
                  <span className="font-mono text-white/70">#6E74FF</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <span className="w-3.5 h-3.5 rounded-full border border-white/40" />
                  <span>logo.svg</span>
                </div>
                <div className="w-full py-1.5 rounded-lg bg-[#E5F973] text-black text-center font-bold text-xs">
                  Book a demo
                </div>
                <div className="p-3 rounded-xl bg-[#E5F973] text-black flex items-center justify-between">
                  <span className="font-bold text-xs">Photobooth</span>
                  <div className="flex -space-x-1">
                    <div className="w-5 h-5 rounded-full bg-black/30" />
                    <div className="w-5 h-5 rounded-full bg-black/50" />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Stage Kit */}
            <div className="rounded-3xl bg-[#121218] border border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div className="space-y-3 mb-6">
                <h4 className="text-xl font-medium text-white tracking-tight">
                  Stage Kit
                </h4>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                  Design branded overlays, lower thirds, and right-side gradients directly in the Welcome platform.
                </p>
              </div>

              {/* Stage Kit UI */}
              <div className="rounded-2xl bg-[#1A1A24] p-4 border border-white/10 space-y-3 text-xs">
                <div className="flex items-center gap-1.5 text-white/90 font-medium">
                  <span className="text-[#8B5CF6]">✦</span> Stage Kit
                </div>
                <div className="flex items-center justify-between text-[10px] text-white/50 border-b border-white/5 pb-2">
                  <span className="text-white">Featured</span>
                  <span>Video</span>
                  <span>Audio</span>
                  <span>Overlays</span>
                  <span>Backgrounds</span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="p-2 rounded-lg bg-black/40 border border-white/10 space-y-1">
                    <span className="text-[9px] text-white/50 block">Agenda title</span>
                    <span className="text-[10px] text-white font-medium">Overlay</span>
                  </div>
                  <div className="p-2 rounded-lg bg-gradient-to-tr from-purple-900/60 to-pink-900/40 border border-white/10 space-y-1">
                    <span className="text-[9px] text-white/50 block">Session title</span>
                    <span className="text-[10px] text-white font-medium">A little talk with the founders</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Green Room */}
            <div className="rounded-3xl bg-[#121218] border border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div className="space-y-3 mb-6">
                <h4 className="text-xl font-medium text-white tracking-tight">
                  Green Room
                </h4>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                  Invite speakers to a private waiting room to meet and prep to go on stage.
                </p>
              </div>

              {/* Green Room Backstage UI */}
              <div className="rounded-2xl bg-[#1A1A24] p-4 border border-white/10 space-y-3 text-xs">
                <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-black">
                  <img
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80"
                    alt="Speaker waiting in green room"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/60 text-[9px] text-white">
                    Elena • Audio OK
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-emerald-400 font-semibold">Green Room 8/12</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                    On stage
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Section Bottom Button: "See all features ➔" */}
        <div className="mt-14 text-center">
          <a
            href="#features"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold text-white/90 bg-transparent hover:bg-white/10 border border-white/20 transition-all duration-200"
          >
            <span>See all features</span>
            <ArrowRight size={13} />
          </a>
        </div>

      </div>
    </section>
  );
}
