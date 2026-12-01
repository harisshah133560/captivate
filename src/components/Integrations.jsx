import React from 'react';

export default function Integrations() {
  return (
    <section className="bg-[#FFFFFF] text-gray-900 py-24 sm:py-32 border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Overlapping White Capsules Stack */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="flex flex-col items-center -space-y-3 w-48 sm:w-56">
              
              {/* Capsule 1: Custom Integration */}
              <div className="w-full py-4 px-6 rounded-full bg-white border border-gray-100 shadow-lg text-center text-xs font-medium text-gray-500 hover:scale-102 transition-transform">
                Custom Integration
              </div>

              {/* Capsule 2: Pardot */}
              <div className="w-full py-4 px-6 rounded-full bg-white border border-gray-100 shadow-xl text-center text-sm font-semibold text-gray-800 tracking-wide hover:scale-102 transition-transform">
                pardot
              </div>

              {/* Capsule 3: Marketo */}
              <div className="w-full py-4 px-6 rounded-full bg-white border border-gray-100 shadow-xl flex items-center justify-center gap-1.5 hover:scale-102 transition-transform">
                <div className="flex items-center gap-0.5">
                  <span className="w-1 h-3.5 bg-[#5C4C9F] rounded-full"></span>
                  <span className="w-1 h-4 bg-[#5C4C9F] rounded-full"></span>
                  <span className="w-1 h-3 bg-[#5C4C9F] rounded-full"></span>
                </div>
                <span className="text-sm font-bold text-[#5C4C9F]">Marketo</span>
              </div>

              {/* Capsule 4: HubSpot */}
              <div className="w-full py-4 px-6 rounded-full bg-white border border-gray-100 shadow-xl flex items-center justify-center gap-2 hover:scale-102 transition-transform">
                <div className="w-3.5 h-3.5 rounded-full border-2 border-[#FF7A59] relative">
                  <span className="w-1 h-1 bg-[#FF7A59] rounded-full absolute -top-1 left-0.5"></span>
                </div>
                <span className="text-sm font-bold text-[#FF7A59]">HubSpot</span>
              </div>

              {/* Capsule 5: Salesforce */}
              <div className="w-full py-4 px-6 rounded-full bg-white border border-gray-100 shadow-2xl flex items-center justify-center gap-2 hover:scale-102 transition-transform ring-1 ring-blue-500/20">
                <div className="w-6 h-4 bg-[#00A1E0] rounded-full relative flex items-center justify-center text-[7px] text-white font-bold">
                  ☁
                </div>
                <span className="text-sm font-extrabold text-[#00A1E0]">salesforce</span>
              </div>

              {/* Capsule 6: Custom Integration */}
              <div className="w-full py-4 px-6 rounded-full bg-white border border-gray-100 shadow-lg text-center text-xs font-medium text-gray-500 hover:scale-102 transition-transform">
                Custom Integration
              </div>

            </div>
          </div>

          {/* Right: Integrate [pill device] your data */}
          <div className="lg:col-span-7 space-y-4">
            <div className="text-5xl sm:text-7xl md:text-8xl font-normal tracking-tight text-gray-950 leading-none">
              <span className="block mb-3">Integrate</span>
              <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                {/* Small Blue Capsule with Hardware/UI device */}
                <div className="w-20 sm:w-28 h-12 sm:h-16 rounded-full bg-[#4E6DF7] p-1.5 shadow-lg flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full rounded-full bg-[#0E0E14] border border-white/20 flex items-center justify-center text-white text-[10px] font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-1"></span>
                    <span>78</span>
                  </div>
                </div>
                <span>your data</span>
              </div>
            </div>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-3 max-w-lg">
              Leverage your existing marketing platforms and sync the data seamlessly into your marketing automation and CRM stack.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
