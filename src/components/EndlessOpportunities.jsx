import React from 'react';

export default function EndlessOpportunities() {
  const rows = [
    { left: 'Webinars', right: 'Company Meetings' },
    { left: 'Product Demos', right: 'Customer Training' },
    { left: 'Community Events', right: 'Fireside Chat' },
    { left: 'AMAs', right: 'Kick-offs' },
    { left: 'Multi-track', right: 'Workshops' },
  ];

  return (
    <section className="bg-[#000000] text-white py-24 sm:py-32 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header: One platform / Endless Opportunities */}
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-12 mb-20">
          <div className="text-sm font-normal text-white/60 tracking-tight sm:pt-4">
            One<br />platform
          </div>
          <div className="text-6xl sm:text-8xl md:text-9xl font-normal tracking-tight text-white leading-none">
            <span className="block">Endless</span>
            <span className="block">Opportunities</span>
          </div>
        </div>

        {/* 2-Column Horizontal Lines List */}
        <div className="border-t border-white/15 divide-y divide-white/15 max-w-5xl mx-auto">
          {rows.map((row, idx) => (
            <div key={idx} className="grid grid-cols-2 py-6 sm:py-8 text-center text-sm sm:text-base md:text-lg text-white/90 hover:text-white transition-colors">
              <div className="border-r border-white/15 px-4 font-normal">
                {row.left}
              </div>
              <div className="px-4 font-normal">
                {row.right}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
