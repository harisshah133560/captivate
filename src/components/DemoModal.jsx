import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Loader2,
  Calendar,
  Clock,
  UserCheck,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DemoModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(5);
  const [autoRedirect, setAutoRedirect] = useState(true);
  const [bookingRef, setBookingRef] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    attendees: '100-500',
  });

  // Countdown timer to auto-launch Studio after demo submission
  useEffect(() => {
    let timer = null;
    if (submitted && autoRedirect && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (submitted && autoRedirect && countdown === 0) {
      handleLaunchStudio();
    }
    return () => clearTimeout(timer);
  }, [submitted, autoRedirect, countdown]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Real API POST call to our Express Backend
      const response = await fetch('/api/demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to schedule demo');
      }

      // Generate a realistic booking reference
      const refCode = 'WLC-' + Math.floor(100000 + Math.random() * 900000);
      setBookingRef(refCode);

      // Save user session to localStorage so StudioDemo immediately reflects their name & company
      localStorage.setItem(
        'last_demo_booking',
        JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company || 'Welcome VIP Partner',
          attendees: formData.attendees,
          bookingRef: refCode,
        })
      );

      setSubmitted(true);
      setCountdown(5);
      setAutoRedirect(true);

      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLaunchStudio = () => {
    setAutoRedirect(false);
    setSubmitted(false);
    onClose();
    navigate('/studio');
  };

  const handleReset = () => {
    setAutoRedirect(false);
    setSubmitted(false);
    setError(null);
    setFormData({ name: '', email: '', company: '', attendees: '100-500' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#12121A] border border-white/15 p-6 sm:p-8 shadow-2xl text-white">
        
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="py-2 space-y-5 animate-in zoom-in-95 duration-200">
            {/* Success Header */}
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 size={30} />
              </div>
              <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-emerald-400">
                BOOKING CONFIRMED • {bookingRef}
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Walkthrough Scheduled!
              </h3>
              <p className="text-xs text-white/60 max-w-sm mx-auto">
                Invitation and calendar invite sent to{' '}
                <span className="text-[#4E6DF7] font-semibold">{formData.email}</span>.
              </p>
            </div>

            {/* Booking Details Card */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <div className="flex items-center gap-2 text-white/80">
                  <Calendar size={14} className="text-[#4E6DF7]" />
                  <span>Thursday, Nov 21, 2024</span>
                </div>
                <div className="flex items-center gap-1.5 text-white/60">
                  <Clock size={13} />
                  <span>2:00 PM EST (45m)</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserCheck size={14} className="text-emerald-400" />
                  <span className="text-white font-medium">Marcus Vance</span>
                </div>
                <span className="text-[11px] text-white/50">Principal Solutions Lead</span>
              </div>
            </div>

            {/* Next Step: Instant Sandbox Launch */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#4E6DF7]/20 to-purple-600/20 border border-[#4E6DF7]/40 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Sparkles size={14} className="text-[#E5F973]" />
                <span>Instant Access: Live Studio Sandbox Ready</span>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                Why wait? We’ve provisioned a live broadcast sandbox for{' '}
                <strong className="text-white">{formData.name || 'you'}</strong>. Experience stage overlays, countdown timers, and speaker controls right now.
              </p>

              {/* Launch Studio Button */}
              <button
                onClick={handleLaunchStudio}
                className="w-full py-3 rounded-full text-sm font-semibold bg-[#4E6DF7] hover:bg-[#3D5DE8] text-white shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2 group"
              >
                <span>Launch Live Studio Sandbox Now</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Auto Redirect Countdown */}
              {autoRedirect && (
                <div className="flex items-center justify-between text-[11px] text-white/50 pt-1">
                  <span>Auto-launching in {countdown}s...</span>
                  <button
                    onClick={() => setAutoRedirect(false)}
                    className="underline hover:text-white transition-colors"
                  >
                    Pause countdown
                  </button>
                </div>
              )}
            </div>

            {/* Back Button */}
            <div className="text-center pt-1">
              <button
                onClick={handleReset}
                className="text-xs text-white/50 hover:text-white transition-colors"
              >
                Back to website
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-[#4361EE] font-bold">
                EXPERIENCE WELCOME LIVE
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Schedule a 1-on-1 Studio Walkthrough
              </h3>
              <p className="text-xs text-white/60">
                See how teams increase webinar attendance by 66% with broadcast-quality stage tools.
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                <AlertCircle size={15} className="flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-medium text-white/70 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Elena Fisher"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#4361EE]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/70 mb-1">Work Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="elena@company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#4361EE]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-white/70 mb-1">Company</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Corp"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#4361EE]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-white/70 mb-1">Avg Attendees</label>
                  <select
                    value={formData.attendees}
                    onChange={(e) => setFormData({ ...formData, attendees: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#1A1A24] border border-white/10 text-white text-sm focus:outline-none focus:border-[#4361EE]"
                  >
                    <option value="50-100">50 - 100</option>
                    <option value="100-500">100 - 500</option>
                    <option value="500-1000">500 - 1,000</option>
                    <option value="1000+">1,000+</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-full text-sm font-semibold bg-[#4361EE] hover:bg-[#3651d4] disabled:opacity-50 text-white shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Connecting to Server...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm VIP Demo Booking</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
