import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function LovedAndTrusted() {
  const [activeIdx, setActiveIdx] = useState(0);

  const testimonials = [
    {
      quote:
        'We chose Welcome because it\u2019s intuitive, beautifully designed, and made for attendee interaction, making it the perfect way to uplevel our experiences. The Slack-like chat, on-stage Q&A, and polling has increased audience engagement.',
      author: 'Ally Masi',
      role: 'Director of Industries Events Marketing',
      company: 'Salesforce',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80',
      logo: (
        <div className="flex items-center gap-1.5 text-[#00A1E0] font-extrabold text-sm">
          <span className="text-lg">☁</span>
          <span>salesforce</span>
        </div>
      ),
    },
    {
      quote:
        'Before Welcome, I had to get a switcher, use Ecamm, OBS and always needed this or that to make it all work. Now, one or two people can run our virtual events easily without any special equipment. With just one platform, we can do everything we want.',
      author: 'Talisha Brantley',
      role: 'VP of Events',
      company: 'Bitwise',
      avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=120&q=80',
      logo: (
        <span className="font-serif font-bold text-white text-base tracking-tight">
          Bitwise
        </span>
      ),
    },
    {
      quote:
        'The Welcome team is a 10 out of 10. We consider them a core partner in our event strategy. The interactive features and broadcast polish has elevated every single webinar we produce.',
      author: 'Leslie Alexander',
      role: 'Head of Brand Events',
      company: 'Dribbble',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      logo: (
        <span className="font-serif italic font-bold text-[#EA4C89] text-lg">
          Dribbble
        </span>
      ),
    },
  ];

  return (
    <section className="bg-[#000000] text-white py-24 sm:py-32 relative overflow-hidden border-t border-white/10">
      
      {/* Top fluid colorful gradient aura across the section */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-r from-[#6EE7B7]/25 via-[#C084FC]/25 to-[#FB7185]/30 blur-3xl opacity-80 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header with Title & Arrow Controls */}
        <div className="flex items-end justify-between mb-16 sm:mb-20">
          <div>
            <h2 className="text-5xl sm:text-7xl md:text-8xl font-normal text-white tracking-tight leading-none">
              Loved &amp;<br />trusted
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
              className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Previous"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => setActiveIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
              className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Next"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Testimonials Outlined Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-3xl border p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 ${
                idx === activeIdx
                  ? 'border-white/40 bg-white/[0.04] shadow-2xl ring-1 ring-white/20'
                  : 'border-white/15 bg-transparent hover:border-white/25'
              }`}
            >
              <p className="text-white/80 text-sm sm:text-base leading-relaxed font-normal mb-8">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-white/20"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white">{item.author}</h4>
                    <p className="text-[10px] text-white/50">{item.role}</p>
                    <p className="text-[10px] text-white/50">{item.company}</p>
                  </div>
                </div>

                <div className="pt-2">
                  {item.logo}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
