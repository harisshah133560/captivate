import React from 'react';

// 1. Adobe
export function AdobeLogo({ className = "h-5 w-auto" }) {
  return (
    <div className={`flex items-center gap-2.5 text-white/80 hover:text-white transition-colors ${className}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current flex-shrink-0" aria-label="Adobe icon">
        <path d="M13.9 0L24 24H18.2L14.7 15.6H9.3L13.9 0ZM0 0H7.4L15.6 24H9.8L0 0Z" />
      </svg>
      <span className="font-bold text-lg tracking-tight font-sans">Adobe</span>
    </div>
  );
}

// 2. Square
export function SquareLogo({ className = "h-5 w-auto" }) {
  return (
    <div className={`flex items-center gap-2.5 text-white/80 hover:text-white transition-colors ${className}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-current fill-none flex-shrink-0" strokeWidth="2.5">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <rect x="7.5" y="7.5" width="9" height="9" rx="2" fill="currentColor" stroke="none" />
      </svg>
      <span className="font-bold text-lg tracking-tight font-sans">Square</span>
    </div>
  );
}

// 3. 1Password
export function OnePasswordLogo({ className = "h-5 w-auto" }) {
  return (
    <div className={`flex items-center gap-2 text-white/80 hover:text-white transition-colors ${className}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current flex-shrink-0" strokeWidth="2.2">
        <circle cx="12" cy="12" r="10" />
        <rect x="10.5" y="6" width="3" height="7" rx="1.5" fill="currentColor" stroke="none" />
        <circle cx="12" cy="15.5" r="2" fill="currentColor" stroke="none" />
      </svg>
      <span className="font-bold text-lg tracking-tight font-sans">
        1Passw<span className="inline-block relative top-[-1px] font-mono">⦿</span>rd
      </span>
    </div>
  );
}

// 4. NBA
export function NBALogo({ className = "h-6 w-auto" }) {
  return (
    <div className={`flex items-center gap-2 text-white/80 hover:text-white transition-colors ${className}`}>
      <div className="w-4 h-7 rounded-sm bg-white/90 p-0.5 flex flex-col items-center justify-between overflow-hidden shadow-sm">
        <svg viewBox="0 0 20 36" className="w-full h-full fill-black">
          {/* Jerry West basketball dribbler silhouette */}
          <circle cx="14" cy="7" r="3" />
          <path d="M6 14 C6 11, 10 10, 14 11 L12 18 L16 23 L14 34 L10 26 L7 34 L6 22 L10 17 Z" />
        </svg>
      </div>
      <span className="font-black italic tracking-widest text-2xl font-sans">
        NBA
      </span>
    </div>
  );
}

// 5. Motive (Formerly KeepTruckin)
export function MotiveLogo({ className = "h-6 w-auto" }) {
  return (
    <div className={`text-white/80 hover:text-white transition-colors ${className}`}>
      <div className="flex items-baseline gap-1">
        <span className="text-xl font-black tracking-tight lowercase font-sans">
          motive
        </span>
      </div>
      <span className="block text-[9px] font-normal text-white/40 tracking-normal mt-0.5">
        Formerly KeepTruckin
      </span>
    </div>
  );
}

// 6. Checkr
export function CheckrLogo({ className = "h-5 w-auto" }) {
  return (
    <div className={`flex items-center text-white/80 hover:text-white transition-colors ${className}`}>
      <span className="font-bold text-xl tracking-tight font-sans">
        Checkr
      </span>
    </div>
  );
}

// 7. Twilio
export function TwilioLogo({ className = "h-5 w-auto" }) {
  return (
    <div className={`flex items-center gap-2 text-white/80 hover:text-white transition-colors ${className}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current flex-shrink-0" strokeWidth="2.2">
        <circle cx="12" cy="12" r="10" />
        <circle cx="8.5" cy="8.5" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="15.5" cy="8.5" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="8.5" cy="15.5" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="15.5" cy="15.5" r="1.6" fill="currentColor" stroke="none" />
      </svg>
      <span className="font-bold text-lg tracking-tight font-sans lowercase">
        twilio
      </span>
    </div>
  );
}

// 8. Broadcom
export function BroadcomLogo({ className = "h-5 w-auto" }) {
  return (
    <div className={`flex items-center gap-2 text-white/80 hover:text-white transition-colors ${className}`}>
      <svg viewBox="0 0 32 16" className="h-4 w-7 fill-none stroke-current flex-shrink-0" strokeWidth="2.5">
        <path d="M2 13 Q10 2 16 9 Q22 16 30 5" strokeLinecap="round" />
      </svg>
      <span className="font-black text-sm tracking-wider uppercase font-sans">
        BROADCOM
      </span>
    </div>
  );
}

// 9. Sendoso
export function SendosoLogo({ className = "h-5 w-auto" }) {
  return (
    <div className={`flex items-center text-white/80 hover:text-white transition-colors ${className}`}>
      <span className="font-serif italic text-xl tracking-tight font-normal">
        Sendoso
      </span>
    </div>
  );
}

// 10. Brex
export function BrexLogo({ className = "h-5 w-auto" }) {
  return (
    <div className={`flex items-center gap-2 text-white/80 hover:text-white transition-colors ${className}`}>
      <svg viewBox="0 0 24 20" className="h-4 w-5 fill-current flex-shrink-0">
        <path d="M0 0h14a6 6 0 0 1 6 6v0a6 6 0 0 1-6 6H4l6 8H4L0 12V0z" />
      </svg>
      <span className="font-bold text-lg tracking-tight font-sans">
        Brex
      </span>
    </div>
  );
}

// 11. Univision
export function UnivisionLogo({ className = "h-5 w-auto" }) {
  return (
    <div className={`flex items-center gap-2 text-white/80 hover:text-white transition-colors ${className}`}>
      <span className="font-black text-xs uppercase tracking-widest font-sans">
        univision
      </span>
    </div>
  );
}
