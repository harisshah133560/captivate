import React, { useState } from 'react';
import confetti from 'canvas-confetti';

export default function JoinUsEvent() {
  const [registered, setRegistered] = useState(false);

  const handleRegister = () => {
    setRegistered(true);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="events" className="bg-[#000000] text-white py-24 sm:py-32 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-16 sm:mb-20">
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-normal text-white tracking-tight">
            Join us
          </h2>
          <button className="px-5 py-2 rounded-full text-xs font-semibold text-white/90 bg-transparent hover:bg-white/10 border border-white/20 transition-all">
            All events
          </button>
        </div>

        {/* Event Card with Curved Border Frame */}
        <div className="rounded-3xl border border-white/20 p-8 sm:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: Event Info */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="px-3.5 py-1.5 rounded-full text-[11px] font-mono font-medium text-white/80 bg-white/5 border border-white/15">
                  December 21, 2022
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight leading-tight max-w-lg">
                Attention-Grabbing Marketing in a Noisy Market
              </h3>

              <div className="pt-2">
                <button
                  onClick={handleRegister}
                  className="px-7 py-2.5 rounded-full text-xs font-semibold text-white bg-[#4E6DF7] hover:bg-[#3D5DE8] transition-all shadow-md shadow-[#4E6DF7]/25"
                >
                  {registered ? "Registered ✓" : "Register"}
                </button>
              </div>
            </div>

            {/* Right: Glowing Cyan Arch with Speakers */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm rounded-t-full rounded-b-3xl bg-gradient-to-b from-[#2DD4BF]/50 via-[#0F766E]/40 to-[#042F2E] p-8 text-center border border-teal-500/30 shadow-2xl">
                
                {/* 2 Portrait Badges */}
                <div className="flex items-center justify-center gap-4 mb-6">
                  {/* Speaker 1 */}
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
                      alt="Alex Kelly"
                      className="w-20 h-28 rounded-full object-cover ring-2 ring-white/20"
                    />
                    <div className="absolute -bottom-2 right-1/2 translate-x-1/2 px-1.5 py-0.5 rounded-full bg-black text-[9px] font-bold text-white uppercase border border-white/20">
                      ceros
                    </div>
                  </div>

                  {/* Speaker 2 */}
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
                      alt="Jena Andres"
                      className="w-20 h-28 rounded-full object-cover ring-2 ring-white/20"
                    />
                    <div className="absolute -bottom-2 right-1/2 translate-x-1/2 px-1.5 py-0.5 rounded-full bg-black text-[9px] font-bold text-white border border-white/20">
                      welcome
                    </div>
                  </div>
                </div>

                {/* Speaker Names & Roles */}
                <div className="grid grid-cols-2 gap-4 text-left text-xs border-t border-white/10 pt-4">
                  <div>
                    <h4 className="font-bold text-white">Alex Kelly</h4>
                    <p className="text-[10px] text-white/60">Director of Digital Marketing</p>
                    <p className="text-[10px] text-white/40">Ceros</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Jena Andres</h4>
                    <p className="text-[10px] text-white/60">Head of Community</p>
                    <p className="text-[10px] text-white/40">Welcome</p>
                  </div>
                </div>

                {/* Footer Brand Match */}
                <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-center gap-3 text-xs text-white/70 font-mono">
                  <span>ceros</span>
                  <span className="text-white/30">|</span>
                  <span>welcome</span>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
