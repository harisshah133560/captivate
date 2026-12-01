import React, { useState } from 'react';
import { ArrowRight, Check, Loader2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Newsletter() {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setError(null);

    try {
      // Real API POST call to our Express Backend
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ firstName, email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to subscribe to newsletter');
      }

      setSubscribed(true);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.85 }
      });
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#000000] text-white py-24 sm:py-32 relative overflow-hidden border-t border-white/10">
      
      {/* Organic fluid aura gradient on the left */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[550px] h-[450px] bg-gradient-to-tr from-[#9333EA]/30 via-[#E11D48]/35 to-[#F97316]/25 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          
          {/* Left: Heading & Stay connected */}
          <div className="lg:col-span-6 space-y-12">
            <h2 className="text-5xl sm:text-7xl md:text-8xl font-normal text-white tracking-tight leading-none">
              Signup for the<br />newsletter
            </h2>
            <p className="text-sm sm:text-base text-white/60 font-normal">
              Stay connected
            </p>
          </div>

          {/* Right: Minimalist Underline Form */}
          <div className="lg:col-span-6 pb-2">
            {subscribed ? (
              <div className="p-4 rounded-xl bg-white/10 border border-white/20 text-white flex items-center gap-2">
                <Check size={18} className="text-emerald-400" />
                <span>Thank you! Your email has been saved to the database.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {error && (
                  <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle size={14} />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="w-full bg-transparent border-b border-white/30 pb-3 text-white placeholder-white/40 text-sm focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full bg-transparent border-b border-white/30 pb-3 pr-10 text-white placeholder-white/40 text-sm focus:outline-none focus:border-white transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="absolute right-0 bottom-3 text-white/70 hover:text-white transition-colors disabled:opacity-40"
                    aria-label="Submit"
                  >
                    {loading ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <ArrowRight size={18} />
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
