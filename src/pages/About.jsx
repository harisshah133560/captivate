import React from 'react';
import { Sparkles, Globe, Shield, Heart, Zap, Award } from 'lucide-react';

export default function About() {
  const stats = [
    { num: '50M+', label: 'Attendee Minutes Streamed' },
    { num: '99.99%', label: 'Broadcast Uptime SLA' },
    { num: '150+', label: 'Countries Participating' },
    { num: '#1', label: 'Awwwards Design of 2024' },
  ];

  const values = [
    {
      icon: Award,
      title: 'Craft & Design First',
      desc: 'We believe virtual experiences should evoke the polish and emotion of an Apple keynote, not a static video conference.',
    },
    {
      icon: Zap,
      title: 'Built for High Intent',
      desc: 'Every poll, overlay, and Q&A question is crafted to transform passive listeners into active qualified buyers.',
    },
    {
      icon: Globe,
      title: 'Zero Friction Everywhere',
      desc: 'No downloads, no plugins, no complicated OBS encoder configurations. Everything works natively in browser.',
    },
    {
      icon: Shield,
      title: 'Enterprise Trust',
      desc: 'SOC2 Type II compliant, GDPR certified, and trusted by global brands like Adobe, Square, and Salesforce.',
    },
  ];

  return (
    <div className="bg-[#000000] text-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Hero Section */}
        <div className="max-w-4xl mb-20 space-y-6">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E5F973]/20 text-[#E5F973] border border-[#E5F973]/30">
            OUR STORY
          </span>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-normal tracking-tight text-white leading-none">
            Webinars don&rsquo;t have to look like 1999.
          </h1>
          <p className="text-base sm:text-xl text-white/70 max-w-2xl leading-relaxed">
            Welcome was founded on a simple realization: while every consumer experience has gotten richer, digital B2B events remained trapped in dull, corporate screen-shares. We built Welcome to give marketers superpowers.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-12 border-y border-white/10 mb-24">
          {stats.map((s, idx) => (
            <div key={idx} className="space-y-1">
              <span className="text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight">
                {s.num}
              </span>
              <p className="text-xs text-white/50">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Values Grid */}
        <div className="mb-24">
          <h2 className="text-3xl sm:text-4xl font-normal text-white mb-12">
            The Principles Behind Our Product
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div key={idx} className="p-8 rounded-3xl bg-[#101016] border border-white/10 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#4E6DF7]/20 border border-[#4E6DF7]/30 flex items-center justify-center text-[#4E6DF7]">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-bold text-white">{v.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team & Culture Banner */}
        <div className="rounded-3xl bg-gradient-to-tr from-[#1E1B4B] via-[#0F172A] to-[#1E293B] border border-white/15 p-8 sm:p-14 text-center space-y-6">
          <h3 className="text-3xl sm:text-4xl font-normal text-white">
            Distributed Across 12 Countries
          </h3>
          <p className="text-sm sm:text-base text-white/70 max-w-xl mx-auto leading-relaxed">
            Our team consists of designers, audio engineers, broadcast veterans, and full-stack systems builders passionate about real-time human connection.
          </p>
          <div className="pt-2">
            <a
              href="#careers"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-[#4E6DF7] hover:bg-[#3D5DE8] transition-all"
            >
              <span>View Open Careers</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
