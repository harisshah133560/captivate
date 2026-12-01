import React, { useState, useEffect } from 'react';
import { ArrowRight, ThumbsUp, Play, Radio, Wifi } from 'lucide-react';
import confetti from 'canvas-confetti';
import { socket } from '../services/socket';

export default function AttendeeExperience() {
  const [pollVotes, setPollVotes] = useState([
    { label: 'Meh', pct: 2, votes: 1 },
    { label: 'Okay', pct: 8, votes: 3 },
    { label: 'Pretty good', pct: 21, votes: 9 },
    { label: 'Great', pct: 17, votes: 7 },
    { label: 'Best day ever!', pct: 52, votes: 22 },
  ]);
  const [selectedPoll, setSelectedPoll] = useState(null);
  const [qaVotes, setQaVotes] = useState(3);
  const [hasVotedQa, setHasVotedQa] = useState(false);
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [floatingReactions, setFloatingReactions] = useState([]);

  useEffect(() => {
    // Socket connection event listeners
    const handleConnect = () => setIsConnected(true);
    const handleDisconnect = () => setIsConnected(false);

    // Initial state received from server
    const handleInitialState = (data) => {
      if (data.poll) setPollVotes(data.poll);
      if (data.qaVotes !== undefined) setQaVotes(data.qaVotes);
    };

    // Live update when ANY user anywhere votes on the poll
    const handlePollUpdate = (updatedPoll) => {
      setPollVotes(updatedPoll);
    };

    // Live update for Q&A
    const handleQaUpdate = (count) => {
      setQaVotes(count);
    };

    // Live floating reactions broadcasted by any user
    const handleReaction = (data) => {
      const id = Date.now() + Math.random();
      const left = Math.floor(Math.random() * 60) + 20; // 20% to 80% horizontal
      setFloatingReactions((prev) => [...prev, { id, emoji: data.emoji, left }]);

      setTimeout(() => {
        setFloatingReactions((prev) => prev.filter((r) => r.id !== id));
      }, 2000);
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('initial:state', handleInitialState);
    socket.on('poll:update', handlePollUpdate);
    socket.on('qa:update', handleQaUpdate);
    socket.on('reaction:broadcast', handleReaction);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('initial:state', handleInitialState);
      socket.off('poll:update', handlePollUpdate);
      socket.off('qa:update', handleQaUpdate);
      socket.off('reaction:broadcast', handleReaction);
    };
  }, []);

  const handleVotePoll = (idx) => {
    setSelectedPoll(idx);

    // Emit event to WebSocket server -> broadcasted to all viewers
    socket.emit('poll:vote', idx);

    confetti({
      particleCount: 25,
      spread: 45,
      origin: { y: 0.6 }
    });
  };

  const handleVoteQa = () => {
    const delta = hasVotedQa ? -1 : 1;
    setHasVotedQa(!hasVotedQa);

    // Emit event to WebSocket server
    socket.emit('qa:upvote', delta);

    if (!hasVotedQa) {
      confetti({
        particleCount: 15,
        spread: 30,
        origin: { y: 0.8 }
      });
    }
  };

  const handleSendReaction = (emoji) => {
    // Emit to WebSocket server
    socket.emit('reaction:send', emoji);
  };

  const totalVotesCount = pollVotes.reduce((sum, p) => sum + (p.votes || 0), 0);

  return (
    <section id="features" className="bg-[#FFFFFF] text-gray-900 pt-28 pb-20 relative overflow-hidden">
      
      {/* Floating Real-time Emoji Layer */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {floatingReactions.map((r) => (
          <div
            key={r.id}
            className="absolute bottom-20 text-3xl sm:text-4xl animate-bounce"
            style={{
              left: `${r.left}%`,
              transition: 'all 2s ease-out',
              animation: 'floatUp 2s forwards',
            }}
          >
            {r.emoji}
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading & Live Socket Indicator */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-bold text-emerald-700 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>WebSockets Active (Real-Time Mode)</span>
          </div>

          <p className="text-xl sm:text-2xl font-normal text-gray-900 tracking-tight">
            An unmatched attendee
          </p>
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-normal text-gray-950 tracking-tighter leading-none">
            Experience
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          
          {/* Card 1: Interactive overlays (Full width / 12 cols) */}
          <div className="md:col-span-12 rounded-3xl bg-gradient-to-tr from-[#99F6E4]/40 via-[#F3E8FF]/40 to-[#FCE7F3]/40 border border-gray-200/70 p-8 sm:p-12 overflow-hidden relative shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-5 space-y-3 z-10">
                <h3 className="text-2xl sm:text-3xl font-medium text-gray-950 tracking-tight">
                  Interactive overlays
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-md">
                  Add custom branded graphics that lay over your live video to intro speakers, emphasize key points, and display clickable CTAs.
                </p>
              </div>

              {/* Visual: Curly red-haired speaker with floating 3D badges */}
              <div className="lg:col-span-7 relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/60 bg-gray-900 aspect-[16/10] sm:aspect-[16/9]">
                  <img
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=80"
                    alt="Speaker with interactive overlays"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

                  {/* Floating Dark Card: "What's next?" with "BOOK A DEMO" */}
                  <div className="absolute top-1/4 left-8 sm:left-12 -rotate-6 z-20">
                    <div className="rounded-2xl bg-[#1C1C24]/90 backdrop-blur-md border border-white/20 p-4 sm:p-5 shadow-2xl text-white space-y-2">
                      <p className="text-lg sm:text-xl font-medium tracking-tight">
                        What&rsquo;s next?
                      </p>
                      <button className="px-3.5 py-1.5 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/20 hover:bg-white/30 border border-white/30 text-white transition-all">
                        BOOK A DEMO
                      </button>
                    </div>
                  </div>

                  {/* Floating Play Badge */}
                  <div className="absolute top-1/2 left-1/3 z-30">
                    <div className="w-10 h-10 rounded-full bg-[#E5F973] flex items-center justify-center shadow-lg shadow-black/30">
                      <Play size={14} className="fill-black text-black ml-0.5" />
                    </div>
                  </div>

                  {/* Floating Yellow "Attendee" Pill */}
                  <div className="absolute bottom-6 left-1/3 z-20">
                    <div className="px-4 py-1.5 rounded-full bg-[#E5F973] text-black text-xs font-semibold shadow-xl border border-black/10">
                      Attendee
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Card 2: Interactive Polls (7 cols) - LIVE WEBSOCKETS! */}
          <div className="md:col-span-12 lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#FFEDD5]/60 via-[#FEE2E2]/40 to-[#FCE7F3]/40 border border-gray-200/70 p-8 sm:p-10 flex flex-col justify-between shadow-sm">
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl sm:text-3xl font-medium text-gray-950 tracking-tight">
                  Interactive Polls
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 font-bold border border-emerald-300">
                  ● LIVE SYNC
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed max-w-md">
                Embed polls directly on stage and watch the results populate in real-time across every open tab simultaneously.
              </p>
            </div>

            {/* Laptop Screen with Asian Man & Real-Time Poll UI */}
            <div className="rounded-2xl bg-[#0E0E12] border border-gray-300/40 p-4 shadow-xl text-white">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                {/* Speaker video */}
                <div className="sm:col-span-5 rounded-xl overflow-hidden aspect-[4/3] bg-black">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
                    alt="Speaker live on stage"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Poll Card */}
                <div className="sm:col-span-7 space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-white/60">
                    <span className="text-emerald-400 font-semibold">• Open poll</span>
                    <span className="font-mono">{totalVotesCount} votes</span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-semibold text-white">
                    How are we feeling today?
                  </h4>

                  <div className="space-y-1.5 pt-1">
                    {pollVotes.map((opt, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleVotePoll(idx)}
                        className={`relative rounded-lg p-2 text-xs flex items-center justify-between cursor-pointer border transition-all ${
                          selectedPoll === idx
                            ? 'border-[#E5F973] bg-[#E5F973]/20 shadow-md ring-1 ring-[#E5F973]/40'
                            : 'border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10'
                        }`}
                      >
                        <div
                          className="absolute left-0 top-0 bottom-0 bg-[#E5F973]/25 rounded-lg transition-all duration-500 ease-out"
                          style={{ width: `${opt.pct}%` }}
                        />
                        <span className="relative z-10 text-white font-medium">{opt.label}</span>
                        <div className="relative z-10 flex items-center gap-2">
                          <span className="text-white/40 text-[9px] font-mono">({opt.votes}v)</span>
                          <span className="text-[#E5F973] font-bold font-mono text-[11px]">{opt.pct}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: HD Video Quality (5 cols) */}
          <div className="md:col-span-12 lg:col-span-5 rounded-3xl bg-[#17171C] border border-gray-800 p-8 sm:p-10 flex flex-col justify-between text-white shadow-sm">
            <div className="space-y-3 mb-6">
              <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
                HD Video Quality
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Provide a better experience for your viewers with crystal clear HD video streaming.
              </p>
            </div>

            {/* Central White Serif "Starting soon" + Judy Thomas */}
            <div className="py-8 text-center space-y-6">
              <h4 className="text-4xl sm:text-5xl font-serif font-normal italic tracking-tight text-white drop-shadow-md">
                Starting<br />soon
              </h4>

              {/* Judy Thomas photo card */}
              <div className="mx-auto w-48 rounded-xl bg-white p-2 text-gray-900 shadow-xl flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80"
                  alt="Judy Thomas"
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="text-left">
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">Host</span>
                  <span className="text-xs font-bold text-gray-900">Judy Thomas</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Q&A (6 cols) - Real-Time Upvotes! */}
          <div className="md:col-span-12 lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#1E293B] via-[#0F766E]/50 to-[#042F2E] border border-gray-700/60 p-8 sm:p-10 flex flex-col justify-between text-white shadow-sm">
            <div className="space-y-3 mb-8">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
                  Q&amp;A
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-400/20 text-teal-300 font-bold">
                  ● REAL-TIME UPVOTING
                </span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed max-w-sm">
                Moderate audience questions, allow upvoting, and bring attendees on-stage.
              </p>
            </div>

            {/* Mint Green Pill Card: "When is the release date? asked by Tommo Jones" */}
            <div className="rounded-2xl bg-[#99F6E4] text-gray-950 p-4 sm:p-5 flex items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
                  alt="Tommo Jones"
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-teal-600/30"
                />
                <div>
                  <p className="text-xs sm:text-sm font-bold text-gray-950">
                    When is the release date?
                  </p>
                  <p className="text-[11px] text-gray-700">
                    asked by Tommo Jones
                  </p>
                </div>
              </div>

              <button
                onClick={handleVoteQa}
                className={`flex flex-col items-center justify-center p-2.5 rounded-xl transition-all ${
                  hasVotedQa ? 'bg-teal-800 text-white shadow-inner' : 'bg-teal-200/80 hover:bg-teal-300 text-teal-950'
                }`}
              >
                <ThumbsUp size={15} className={hasVotedQa ? 'fill-white' : ''} />
                <span className="text-[11px] font-bold mt-0.5">{qaVotes} votes</span>
              </button>
            </div>
          </div>

          {/* Card 5: Chat (6 cols) - Live Emoji Broadcasting! */}
          <div className="md:col-span-12 lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#E0E7FF]/60 via-[#F3E8FF]/60 to-[#FCE7F3]/60 border border-gray-200/80 p-8 sm:p-10 flex flex-col justify-between shadow-sm">
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl sm:text-3xl font-medium text-gray-950 tracking-tight">
                  Chat
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-700 font-bold border border-pink-200">
                  ● LIVE BROADCAST
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
                Chat is where engagement happens. Click any reaction below to float it live across everyone&rsquo;s screen!
              </p>
            </div>

            {/* Chat Stream & Interactive Floating Reactions Bar */}
            <div className="space-y-3 max-w-md ml-auto w-full">
              {/* Message 1 */}
              <div className="p-3 rounded-2xl bg-[#F43F5E]/15 border border-[#F43F5E]/20 text-xs text-gray-900 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#BE123C] block text-[11px]">Beckett Miller</span>
                  <span>So pumped to be here!</span>
                </div>
                <span className="text-sm">🔥</span>
              </div>

              {/* Message 2 */}
              <div className="p-3 rounded-2xl bg-[#F43F5E]/15 border border-[#F43F5E]/20 text-xs text-gray-900">
                <span className="font-bold text-[#BE123C] block text-[11px]">Arlene McCoy</span>
                <span>Hi, joining from San Francisco!</span>
              </div>

              {/* Interactive Live Reaction Trigger Bar */}
              <div className="pt-2 flex items-center justify-between bg-white/70 backdrop-blur-md p-2.5 rounded-2xl border border-gray-200">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider pl-1">
                  Send Reaction:
                </span>
                <div className="flex items-center gap-2">
                  {['🔥', '❤️', '👏', '🚀', '🎉'].map((emoji, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendReaction(emoji)}
                      className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 active:scale-125 border border-gray-200 flex items-center justify-center text-sm shadow-sm transition-all"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Section Bottom Pill Button: "See all features ➔" */}
        <div className="mt-14 text-center">
          <a
            href="#features"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold text-gray-900 bg-transparent hover:bg-gray-100 border border-gray-300 transition-all duration-200"
          >
            <span>See all features</span>
            <ArrowRight size={13} />
          </a>
        </div>

      </div>
    </section>
  );
}
