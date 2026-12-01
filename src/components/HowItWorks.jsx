import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function HowItWorks({ onOpenDemo }) {
  return (
    <section id="how-it-works" className="bg-[#FFFFFF] text-gray-900 py-24 sm:py-32 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Top Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          <div className="lg:col-span-6">
            <h2 className="text-6xl sm:text-7xl md:text-8xl font-normal text-gray-950 tracking-tight leading-none">
              How it<br />works
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-4 lg:pt-2">
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-lg">
              Manage your experience from start to finish, from integrations to registration and from interactive stage elements to post-event data, it&rsquo;s all here.
            </p>
            <button
              onClick={onOpenDemo}
              className="px-6 py-2 rounded-full text-xs font-semibold text-white bg-[#4E6DF7] hover:bg-[#3D5DE8] transition-all shadow-md shadow-[#4E6DF7]/25"
            >
              Learn more
            </button>
          </div>
        </div>

        {/* 3 Steps with Stadium / Capsule Rounded-Full Visuals */}
        <div className="space-y-12 sm:space-y-16">
          
          {/* Step 1: Create */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-gray-100 pt-12">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-xs text-gray-400 font-medium block">Step 1</span>
              <h3 className="text-3xl sm:text-4xl font-normal text-gray-950 tracking-tight flex items-center gap-1.5">
                <span>Create</span>
                <ArrowUpRight size={24} className="stroke-[2]" />
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed max-w-sm pt-1">
                Welcome Studio gives you all the tools you need to create and host virtual experiences that look awesome and put your brand centerstage.
              </p>
            </div>

            {/* Stadium Capsule Pill */}
            <div className="lg:col-span-8">
              <div className="w-full h-44 sm:h-56 rounded-full overflow-hidden bg-gradient-to-r from-[#DDD6FE] via-[#BAE6FD] to-[#FED7AA] border border-gray-200 shadow-md relative flex items-center justify-between p-4 sm:p-6">
                
                {/* Agenda Builder Mini Screen */}
                <div className="hidden sm:block w-64 rounded-2xl bg-[#12121A] text-white p-3 space-y-2 text-[10px] shadow-xl">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>Doors open • 10m</span>
                  </div>
                  <div className="p-1.5 rounded bg-white/10 flex items-center justify-between">
                    <span>1:30 Countdown timer</span>
                    <span className="text-[9px] text-white/50">Edit</span>
                  </div>
                </div>

                {/* Sand Dunes Stage */}
                <div className="relative flex-1 h-full rounded-full overflow-hidden ml-3 bg-black flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=700&q=80"
                    alt="Stage dunes"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute text-5xl sm:text-6xl font-serif italic text-[#F4F1D6] drop-shadow-xl">
                    1:30
                  </span>
                </div>

              </div>
            </div>
          </div>

          {/* Step 2: Engage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-gray-100 pt-12">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-xs text-gray-400 font-medium block">Step 2</span>
              <h3 className="text-3xl sm:text-4xl font-normal text-gray-950 tracking-tight flex items-center gap-1.5">
                <span>Engage</span>
                <ArrowUpRight size={24} className="stroke-[2]" />
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed max-w-sm pt-1">
                Cut through the yawns, grab your audience&rsquo;s attention, and turn passive attendees into active participants.
              </p>
            </div>

            {/* Stadium Capsule Pill */}
            <div className="lg:col-span-8">
              <div className="w-full h-44 sm:h-56 rounded-full overflow-hidden bg-gradient-to-r from-[#FCA5A5]/60 via-[#FBCFE8] to-[#DDD6FE] border border-gray-200 shadow-md relative flex items-center justify-center p-3 sm:p-4">
                
                <div className="rounded-2xl overflow-hidden bg-[#0E0E12] border border-gray-300/40 p-3 shadow-xl text-white flex items-center gap-4 max-w-lg">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80"
                    alt="Speaker live"
                    className="w-24 h-24 rounded-xl object-cover"
                  />
                  <div className="space-y-1.5 flex-1 text-[11px]">
                    <span className="text-[9px] text-white/50 block">How are you feeling today?</span>
                    <div className="p-1 rounded bg-white/10 flex justify-between text-[10px]">
                      <span>Great</span>
                      <span className="text-white/60">17%</span>
                    </div>
                    <div className="p-1 rounded bg-[#E5F973]/20 border border-[#E5F973]/40 flex justify-between text-[10px]">
                      <span>Best day ever!</span>
                      <span className="text-[#E5F973] font-bold">52%</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Step 3: Analyze */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-gray-100 pt-12">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-xs text-gray-400 font-medium block">Step 3</span>
              <h3 className="text-3xl sm:text-4xl font-normal text-gray-950 tracking-tight flex items-center gap-1.5">
                <span>Analyze</span>
                <ArrowUpRight size={24} className="stroke-[2]" />
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed max-w-sm pt-1">
                Track the success of your events with deep insights and analytics measured across the entire attendee experience.
              </p>
            </div>

            {/* Stadium Capsule Pill */}
            <div className="lg:col-span-8">
              <div className="w-full h-44 sm:h-56 rounded-full overflow-hidden bg-gradient-to-r from-[#F87171]/50 via-[#F43F5E]/30 to-[#FB7185]/60 border border-gray-200 shadow-md relative flex items-center justify-center p-3 sm:p-6">
                
                <div className="w-full max-w-md rounded-2xl bg-[#121218] border border-white/15 p-4 text-white space-y-3 shadow-xl">
                  <div className="flex items-center justify-between text-[10px] text-white/50 border-b border-white/10 pb-2">
                    <span className="font-semibold text-white">Feature Launch</span>
                    <span className="font-mono text-emerald-400">Analytics</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-1.5 rounded-lg bg-white/5">
                      <span className="text-lg font-bold text-white block">93m</span>
                      <span className="text-[8px] text-white/40 uppercase">Avg time spent</span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white/5">
                      <span className="text-lg font-bold text-emerald-400 block">1.9</span>
                      <span className="text-[8px] text-white/40 uppercase">Engagements</span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white/5">
                      <span className="text-lg font-bold text-blue-400 block">21.3%</span>
                      <span className="text-[8px] text-white/40 uppercase">Attendance</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
