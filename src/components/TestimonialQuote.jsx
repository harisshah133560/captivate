import React from 'react';
import { Wifi, Signal, Battery, MessageSquare, HelpCircle, BarChart2, Users } from 'lucide-react';

export default function TestimonialQuote({ onOpenDemo }) {
  return (
    <section className="bg-[#000000] text-white py-24 sm:py-32 relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Quote & Attribution */}
          <div className="lg:col-span-6 space-y-6">
            <blockquote className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white leading-tight">
              &ldquo;Makes other platforms<br />look like the 1990&rsquo;s&rdquo;
            </blockquote>

            <p className="text-sm sm:text-base text-white/60 font-normal">
              -Nate Skinner, CMO at Onfido
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenDemo}
                className="px-6 py-2.5 rounded-full text-xs font-semibold text-white/90 bg-transparent hover:bg-white/10 border border-white/20 transition-all duration-200"
              >
                Read customer stories
              </button>
            </div>
          </div>

          {/* Right: Realistic iPhone Hand Showcase */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              
              {/* iPhone Mockup Frame */}
              <div className="mx-auto w-[280px] sm:w-[300px] rounded-[48px] bg-[#1C1C24] p-3 shadow-2xl border-4 border-[#2A2A38] ring-1 ring-white/10">
                
                {/* Phone Bezel */}
                <div className="rounded-[40px] overflow-hidden bg-[#0A0A10] border border-white/10 aspect-[9/18.5] flex flex-col justify-between p-4 pt-6 relative text-white">
                  
                  {/* Speaker Notch */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-30" />

                  {/* Top Bar: Vega Product Launch */}
                  <div className="flex items-center justify-between text-[10px] text-white/60 pt-2 pb-3 border-b border-white/10">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="font-semibold text-white">Vega Product Launch</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Signal size={10} />
                      <Wifi size={10} />
                    </div>
                  </div>

                  {/* Glowing Purple Card with Countdown: :43 */}
                  <div className="my-2 p-5 rounded-2xl bg-gradient-to-tr from-[#7C3AED] via-[#8B5CF6] to-[#C084FC] text-center shadow-lg shadow-purple-500/20">
                    <span className="text-4xl font-light font-mono text-white tracking-tighter">
                      :43
                    </span>
                  </div>

                  {/* OPEN POLL Pill */}
                  <div className="my-1">
                    <div className="w-full py-1.5 rounded-full bg-[#6D28D9] text-center text-[10px] font-bold tracking-wider uppercase text-white shadow-sm">
                      OPEN POLL
                    </div>
                  </div>

                  {/* Poll Question Card */}
                  <div className="my-1 p-3 rounded-xl bg-white/5 border border-white/10 space-y-2 text-[11px]">
                    <p className="font-medium text-white/90 leading-snug">
                      According to Steve Wilhite, what was the subject of the first animated GIF?
                    </p>

                    <div className="space-y-1">
                      <div className="p-1.5 rounded-md bg-white/10 text-white/80 text-[10px]">
                        Kitten playing with string
                      </div>
                      <div className="p-1.5 rounded-md bg-white/10 text-white/80 text-[10px]">
                        Plane
                      </div>
                      <div className="p-1.5 rounded-md bg-[#6D28D9]/40 border border-[#6D28D9] text-white text-[10px]">
                        Salt Bae
                      </div>
                      <div className="p-1.5 rounded-md bg-white/10 text-white/80 text-[10px]">
                        Homer backing into a hedge
                      </div>
                    </div>
                  </div>

                  {/* Bottom Navigation */}
                  <div className="flex items-center justify-around pt-2 border-t border-white/10 text-white/50 text-[9px]">
                    <div className="flex flex-col items-center gap-0.5 text-[#8B5CF6]">
                      <MessageSquare size={12} />
                      <span>Chat</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <HelpCircle size={12} />
                      <span>Q&amp;A</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <BarChart2 size={12} />
                      <span>Polls</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <Users size={12} />
                      <span>People</span>
                    </div>
                  </div>

                  {/* Home Bar */}
                  <div className="w-24 h-1 bg-white/30 rounded-full mx-auto mt-2" />

                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
