import React, { useState } from 'react';
import { Check, HelpCircle, Sparkles, ArrowRight } from 'lucide-react';

export default function Pricing({ onOpenDemo }) {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);

  const plans = [
    {
      name: 'Starter',
      desc: 'Ideal for small teams and founders hosting quarterly launches and community meetups.',
      price: annual ? 79 : 99,
      attendees: 'Up to 250 attendees',
      features: [
        '1080p HD live broadcast quality',
        'Standard Stage Kit & lower thirds',
        'Interactive audience polls & Q&A',
        'Slack-like chat with emojis',
        'Cloud recording storage (30 days)',
        'Standard email support',
      ],
      popular: false,
      cta: 'Start with Starter',
    },
    {
      name: 'Growth',
      desc: 'For high-growth marketing and demand-gen teams converting pipeline every week.',
      price: annual ? 239 : 299,
      attendees: 'Up to 1,000 attendees',
      features: [
        'Everything in Starter, plus:',
        'Drag-n-drop Agenda Builder',
        'Backstage Green Room for speakers',
        'Custom brand domains & fonts',
        '2-Way CRM Sync (Salesforce & HubSpot)',
        'Unlimited recording storage',
        'Priority live event chat support',
      ],
      popular: true,
      cta: 'Get Growth Plan',
    },
    {
      name: 'Enterprise',
      desc: 'For large organizations needing custom capacity, multi-track stages, and enterprise SLAs.',
      price: 'Custom',
      attendees: 'Up to 10,000+ attendees',
      features: [
        'Everything in Growth, plus:',
        'Dedicated Technical Event Producer',
        'Multi-track breakout rooms',
        'Enterprise Single Sign-On (SAML/Okta)',
        '99.99% Uptime SLA agreement',
        'Custom contract & invoicing',
        'Dedicated customer success manager',
      ],
      popular: false,
      cta: 'Talk to Sales',
    },
  ];

  const faqs = [
    {
      q: 'Do attendees need to download any software?',
      a: 'No! Welcome runs 100% natively in any modern web browser (Chrome, Safari, Edge, Firefox) on both desktop and mobile devices. Zero downloads required.',
    },
    {
      q: 'Can I test Welcome before purchasing?',
      a: 'Yes, you can request a sandbox VIP walkthrough or test session anytime by clicking the Demo button in the navigation.',
    },
    {
      q: 'What happens if my event exceeds the attendee limit?',
      a: 'Welcome provides automated capacity buffer scaling so no attendee is ever turned away at the door. Overage seats are simply billed at transparent per-attendee rates.',
    },
    {
      q: 'How does the CRM sync work?',
      a: 'Welcome automatically syncs attendee watch duration, poll responses, and submitted questions straight to your leads/contacts in Salesforce, HubSpot, and Marketo in real time.',
    },
  ];

  return (
    <div className="bg-[#000000] text-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#4E6DF7]/20 text-[#4E6DF7] border border-[#4E6DF7]/30">
            TRANSPARENT PRICING
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white">
            Plans built for modern<br />revenue teams
          </h1>
          <p className="text-base text-white/60 max-w-xl mx-auto">
            Choose the plan that fits your event cadence. Upgrade, downgrade, or cancel anytime.
          </p>

          {/* Billing Switcher */}
          <div className="pt-6 flex items-center justify-center gap-3">
            <span className={`text-xs font-medium ${!annual ? 'text-white' : 'text-white/50'}`}>
              Monthly
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className="w-14 h-7 rounded-full bg-white/20 p-1 flex items-center transition-colors relative"
            >
              <div
                className={`w-5 h-5 rounded-full bg-[#4E6DF7] transition-transform ${
                  annual ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-xs font-medium flex items-center gap-1.5 ${annual ? 'text-white' : 'text-white/50'}`}>
              <span>Annual</span>
              <span className="px-2 py-0.5 rounded-full bg-[#E5F973] text-black font-bold text-[10px]">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-24">
          {plans.map((p, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between border transition-all relative ${
                p.popular
                  ? 'bg-gradient-to-b from-[#1C1C28] to-[#0E0E14] border-[#4E6DF7] shadow-2xl shadow-blue-500/10 ring-1 ring-[#4E6DF7]/40'
                  : 'bg-[#101016] border-white/10 hover:border-white/20'
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#4E6DF7] text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">{p.name}</h3>
                  <p className="text-xs text-white/60 mt-1 leading-relaxed">{p.desc}</p>
                </div>

                <div className="flex items-baseline gap-1 border-b border-white/10 pb-6">
                  {typeof p.price === 'number' ? (
                    <>
                      <span className="text-5xl font-extrabold text-white tracking-tight">${p.price}</span>
                      <span className="text-xs text-white/50">/month</span>
                    </>
                  ) : (
                    <span className="text-4xl font-extrabold text-white">{p.price}</span>
                  )}
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold text-[#E5F973] block uppercase tracking-wider">
                    {p.attendees}
                  </span>
                  <ul className="space-y-2.5 text-xs text-white/70">
                    {p.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <Check size={14} className="text-[#10B981] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={onOpenDemo}
                  className={`w-full py-3 rounded-full text-xs font-semibold transition-all ${
                    p.popular
                      ? 'bg-[#4E6DF7] hover:bg-[#3D5DE8] text-white shadow-lg shadow-blue-500/25'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  {p.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto border-t border-white/10 pt-20">
          <h2 className="text-3xl sm:text-4xl font-normal text-white text-center mb-10">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 cursor-pointer hover:border-white/20 transition-all"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <div className="flex items-center justify-between font-semibold text-sm text-white">
                  <span>{faq.q}</span>
                  <span className="text-white/40 text-lg">{openFaq === idx ? '−' : '+'}</span>
                </div>
                {openFaq === idx && (
                  <p className="text-xs text-white/70 mt-3 pt-3 border-t border-white/10 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
