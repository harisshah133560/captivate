import React from 'react';
import { Laptop } from 'lucide-react';

export default function DriveRevenue() {
  return (
    <section className="bg-[#FFFFFF] text-gray-900 py-24 sm:py-32 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Drive [laptop badge] Revenue */}
          <div className="lg:col-span-6 space-y-4">
            <div className="text-5xl sm:text-7xl md:text-8xl font-normal tracking-tight text-gray-950 leading-none">
              <span className="block mb-3">Drive</span>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="w-20 sm:w-24 h-12 sm:h-14 rounded-2xl bg-[#E5F973] border border-black/10 flex items-center justify-center p-2 shadow-sm">
                  <div className="w-full h-full rounded-lg bg-white border border-black/10 flex items-center justify-center text-[10px] font-bold text-gray-800">
                    2024
                  </div>
                </div>
                <span>Revenue</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Metric Stats with horizontal dividers */}
          <div className="lg:col-span-6 space-y-10 sm:space-y-12">
            
            {/* Stat 1 */}
            <div className="space-y-1 pb-8 border-b border-gray-200">
              <div className="text-5xl sm:text-6xl md:text-7xl font-normal text-gray-950 tracking-tight">
                +87%
              </div>
              <p className="text-xs sm:text-sm text-gray-700">
                increased attendee engagement
              </p>
              <p className="text-[11px] text-gray-400">
                at Bitwise
              </p>
            </div>

            {/* Stat 2 */}
            <div className="space-y-1 pb-8 border-b border-gray-200">
              <div className="text-5xl sm:text-6xl md:text-7xl font-normal text-gray-950 tracking-tight">
                $1.7M
              </div>
              <p className="text-xs sm:text-sm text-gray-700">
                pipeline generated
              </p>
              <p className="text-[11px] text-gray-400">
                at Everbridge
              </p>
            </div>

            {/* Stat 3 */}
            <div className="space-y-1">
              <div className="text-5xl sm:text-6xl md:text-7xl font-normal text-gray-950 tracking-tight">
                58%
              </div>
              <p className="text-xs sm:text-sm text-gray-700">
                attendee conversion rate
              </p>
              <p className="text-[11px] text-gray-400">
                at Interfolio
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
