import React from 'react';

export default function FinalCTA({ onOpenDemo }) {
  return (
    <section className="bg-[#FFFFFF] text-gray-900 pt-28 pb-20 border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Centered Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-6xl sm:text-8xl md:text-9xl font-normal text-gray-950 tracking-tighter leading-none">
            <span className="block">Experience</span>
            <span className="block">Welcome</span>
          </div>

          <p className="text-gray-600 text-sm sm:text-base font-normal max-w-md mx-auto mt-6 leading-relaxed">
            A webinar platform designed for marketers to host jaw-dropping experiences that drive revenue.
          </p>

          <div className="mt-8">
            <button
              onClick={onOpenDemo}
              className="px-7 py-3 rounded-full text-xs font-semibold text-white bg-[#4E6DF7] hover:bg-[#3D5DE8] transition-all shadow-md shadow-[#4E6DF7]/25"
            >
              Request a demo
            </button>
          </div>
        </div>

        {/* TWO Rows of Floating Stadium Pill Capsules */}
        <div className="space-y-6 pt-8 -mx-6 sm:-mx-12 overflow-x-hidden">
          
          {/* Row 1: Capsules */}
          <div className="flex items-center gap-6 justify-center min-w-[1200px] opacity-95">
            {/* Capsule 1: Poll UI */}
            <div className="w-80 h-36 rounded-full overflow-hidden bg-gradient-to-r from-purple-200 to-pink-200 p-2 border border-gray-200 shadow-md flex items-center justify-center">
              <div className="p-3 rounded-2xl bg-black/80 text-white text-[10px] w-48 space-y-1">
                <span>How are you feeling today?</span>
                <div className="p-1 rounded bg-[#E5F973]/20 text-[#E5F973] font-bold">Best day ever! 52%</div>
              </div>
            </div>

            {/* Capsule 2: Desert Stage 1:30 */}
            <div className="w-96 h-36 rounded-full overflow-hidden bg-black border border-gray-200 shadow-md relative flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80"
                alt="Stage dunes"
                className="w-full h-full object-cover"
              />
              <span className="absolute font-serif italic text-4xl text-[#F4F1D6] drop-shadow-lg">
                1:30
              </span>
            </div>

            {/* Capsule 3: Hub device */}
            <div className="w-80 h-36 rounded-full overflow-hidden bg-gradient-to-r from-blue-500 to-indigo-600 p-3 border border-gray-200 shadow-md flex items-center justify-center">
              <div className="w-36 h-24 rounded-2xl bg-[#0E0E14] border border-white/20 flex flex-col items-center justify-center text-white text-xs font-mono">
                <span className="text-emerald-400">● 78</span>
                <span className="text-[9px] text-white/50">Realtime Sync</span>
              </div>
            </div>
          </div>

          {/* Row 2: Capsules (Staggered) */}
          <div className="flex items-center gap-6 justify-center min-w-[1200px] opacity-95 -translate-x-12">
            {/* Capsule 4: Asian man in yellow */}
            <div className="w-96 h-36 rounded-full overflow-hidden bg-gradient-to-r from-amber-200 to-rose-200 p-2 border border-gray-200 shadow-md flex items-center gap-4 px-6">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                alt="Speaker"
                className="w-20 h-20 rounded-full object-cover shadow"
              />
              <div className="text-xs text-gray-800 font-semibold">
                Live Keynote Stage
              </div>
            </div>

            {/* Capsule 5: Agenda Builder */}
            <div className="w-96 h-36 rounded-full overflow-hidden bg-gradient-to-r from-sky-200 to-violet-200 p-2 border border-gray-200 shadow-md flex items-center justify-center">
              <div className="p-3 rounded-2xl bg-[#12121A] text-white text-[10px] w-56 flex items-center justify-between">
                <span>Doors open (10 mins)</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">Stage</span>
              </div>
            </div>

            {/* Capsule 6: Host presentation */}
            <div className="w-80 h-36 rounded-full overflow-hidden bg-black border border-gray-200 shadow-md relative flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
                alt="Host"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
