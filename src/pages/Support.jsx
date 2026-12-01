import React, { useState } from 'react';
import { Search, MessageSquare, LifeBuoy, FileText, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Support() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'General Support',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // POST to our real Express & MongoDB backend!
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit support ticket');
      }

      setSubmitted(true);
      confetti({
        particleCount: 35,
        spread: 50,
        origin: { y: 0.7 }
      });
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#000000] text-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#4E6DF7]/20 text-[#4E6DF7] border border-[#4E6DF7]/30">
            WELCOME HELP DESK
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white">
            How can we help you?
          </h1>
          <p className="text-sm sm:text-base text-white/60 max-w-lg mx-auto">
            Browse our knowledge guides or open a priority ticket directly with our 24/7 technical operations team.
          </p>

          {/* Search bar simulation */}
          <div className="max-w-lg mx-auto pt-4 relative">
            <Search size={18} className="absolute left-4 top-7 text-white/40" />
            <input
              type="text"
              placeholder="Search guides, CRM setup, stage audio..."
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#4E6DF7]"
            />
          </div>
        </div>

        {/* 3 Quick Help Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="p-6 rounded-3xl bg-[#101016] border border-white/10 space-y-2 hover:border-white/20 transition-all">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <FileText size={20} />
            </div>
            <h3 className="font-bold text-white text-base">Stage Setup Guide</h3>
            <p className="text-xs text-white/60">Best practices for lighting, 1080p camera configuration, and mic inputs.</p>
          </div>

          <div className="p-6 rounded-3xl bg-[#101016] border border-white/10 space-y-2 hover:border-white/20 transition-all">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <LifeBuoy size={20} />
            </div>
            <h3 className="font-bold text-white text-base">CRM &amp; Integrations</h3>
            <p className="text-xs text-white/60">Step-by-step documentation for Salesforce, HubSpot, and custom webhooks.</p>
          </div>

          <div className="p-6 rounded-3xl bg-[#101016] border border-white/10 space-y-2 hover:border-white/20 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <MessageSquare size={20} />
            </div>
            <h3 className="font-bold text-white text-base">Green Room Prep</h3>
            <p className="text-xs text-white/60">How to invite guest speakers backstage and run tech checks before broadcast.</p>
          </div>
        </div>

        {/* Contact Support Ticket Form */}
        <div className="max-w-2xl mx-auto rounded-3xl bg-[#111118] border border-white/15 p-8 sm:p-12 shadow-2xl">
          <div className="mb-6 space-y-1">
            <h2 className="text-2xl font-bold text-white">Open a Support Ticket</h2>
            <p className="text-xs text-white/60">Our engineer response time is currently under 20 minutes.</p>
          </div>

          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 size={28} />
              </div>
              <h3 className="text-xl font-bold text-white">Ticket Submitted!</h3>
              <p className="text-xs text-white/70 max-w-sm mx-auto">
                Thanks {formData.name}! Your request has been logged to the database. We will reply to <span className="text-[#4E6DF7]">{formData.email}</span> shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', category: 'General Support', subject: '', message: '' });
                }}
                className="mt-4 px-5 py-2 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 text-white"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                  <AlertCircle size={15} />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-white/70 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Elena Fisher"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:border-[#4E6DF7]"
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
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:border-[#4E6DF7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-white/70 mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#1A1A24] border border-white/10 text-white text-xs focus:outline-none focus:border-[#4E6DF7]"
                >
                  <option value="General Support">General Support</option>
                  <option value="Audio & Video Troubleshooting">Audio &amp; Video Troubleshooting</option>
                  <option value="CRM & Integrations">CRM &amp; Integrations</option>
                  <option value="Billing & Plans">Billing &amp; Plans</option>
                  <option value="Feature Request">Feature Request</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-white/70 mb-1">Subject *</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Need assistance configuring lower third overlay..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:border-[#4E6DF7]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/70 mb-1">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your issue or question in detail..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:border-[#4E6DF7]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-full text-xs font-semibold bg-[#4E6DF7] hover:bg-[#3D5DE8] disabled:opacity-50 text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25"
                >
                  {loading ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>Submitting Ticket to Server...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Priority Ticket</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

        </div>

      </div>
    </div>
  );
}
