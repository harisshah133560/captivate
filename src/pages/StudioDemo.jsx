import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Play,
  Pause,
  RotateCcw,
  Layers,
  BarChart2,
  Users,
  Mic,
  MicOff,
  Video,
  VideoOff,
  MessageSquare,
  Sparkles,
  ArrowLeft,
  Volume2,
  Send,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function StudioDemo() {
  const navigate = useNavigate();

  // Load user info from localStorage or fallback
  const [userName, setUserName] = useState('Guest Producer');
  const [userCompany, setUserCompany] = useState('Welcome Studio');

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('welcome_user');
      const savedDemo = localStorage.getItem('last_demo_booking');
      if (savedDemo) {
        const parsed = JSON.parse(savedDemo);
        if (parsed.name) setUserName(parsed.name);
        if (parsed.company) setUserCompany(parsed.company);
      } else if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed.name) setUserName(parsed.name);
        if (parsed.company) setUserCompany(parsed.company);
      }
    } catch (e) {
      console.warn(e);
    }
  }, []);

  // Studio Interactive States
  const [timerSeconds, setTimerSeconds] = useState(90);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [showLowerThird, setShowLowerThird] = useState(true);
  const [showStagePoll, setShowStagePoll] = useState(false);
  const [showCountdownOverlay, setShowCountdownOverlay] = useState(true);
  const [activeSpeakerOnStage, setActiveSpeakerOnStage] = useState('Elena Fisher');

  // Speakers in Green Room
  const [greenRoomSpeakers, setGreenRoomSpeakers] = useState([
    {
      name: 'Elena Fisher',
      role: 'VP of Product',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      micOn: true,
      camOn: true,
      onStage: true,
    },
    {
      name: 'Marcus Vance',
      role: 'Chief Technology Officer',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      micOn: true,
      camOn: true,
      onStage: false,
    },
    {
      name: 'Sarah Chen',
      role: 'Head of Design',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      micOn: false,
      camOn: true,
      onStage: false,
    },
  ]);

  // Live Simulated Chat Stream
  const [chatMessages, setChatMessages] = useState([
    { user: 'Maya Lin', text: 'Audio and lighting look incredible! 🔥', time: '10:01 AM' },
    { user: 'Tommo Jones', text: 'Is this streaming natively in 1080p?', time: '10:02 AM' },
    { user: 'David Kim', text: 'Yes, no OBS needed at all!', time: '10:03 AM' },
  ]);
  const [newMsg, setNewMsg] = useState('');

  // Countdown timer interval
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((sec) => sec - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const formatTimer = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      { user: userName, text: newMsg.trim(), time: 'Just now' },
    ]);
    setNewMsg('');
  };

  const toggleSpeakerStage = (index) => {
    setGreenRoomSpeakers((prev) =>
      prev.map((s, i) => (i === index ? { ...s, onStage: !s.onStage } : s))
    );
    setActiveSpeakerOnStage(greenRoomSpeakers[index].name);
  };

  const toggleSpeakerMic = (index) => {
    setGreenRoomSpeakers((prev) =>
      prev.map((s, i) => (i === index ? { ...s, micOn: !s.micOn } : s))
    );
  };

  const toggleSpeakerCam = (index) => {
    setGreenRoomSpeakers((prev) =>
      prev.map((s, i) => (i === index ? { ...s, camOn: !s.camOn } : s))
    );
  };

  return (
    <div className="min-h-screen bg-[#08080C] text-white flex flex-col font-sans">
      
      {/* Top Producer Navigation Bar */}
      <header className="bg-[#101018] border-b border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white px-3 py-1.5 rounded-full bg-white/5 border border-white/10 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Exit Studio</span>
          </Link>

          <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-white">
              LIVE BROADCAST
            </span>
            <span className="text-xs text-white/50 hidden md:inline">• 1,420 attending</span>
          </div>
        </div>

        {/* User Producer Pill */}
        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-full bg-[#4E6DF7]/20 border border-[#4E6DF7]/40 text-xs font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Producer: {userName}</span>
            <span className="text-white/40 hidden sm:inline">({userCompany})</span>
          </div>
        </div>
      </header>

      {/* Main Studio Work Area */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
        
        {/* Left Column: Stage Production Tools (3 cols) */}
        <aside className="lg:col-span-3 bg-[#0D0D14] border-r border-white/10 p-5 space-y-6 overflow-y-auto">
          
          {/* Section: Stage Controls */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-white/50">
              <span className="flex items-center gap-1.5">
                <Layers size={13} className="text-[#4E6DF7]" />
                Stage Overlays
              </span>
            </div>

            <div className="space-y-2">
              {/* Lower Third Toggle */}
              <button
                onClick={() => setShowLowerThird(!showLowerThird)}
                className={`w-full p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                  showLowerThird
                    ? 'bg-[#4E6DF7]/20 border-[#4E6DF7] text-white shadow-md'
                    : 'bg-white/5 border-white/10 text-white/60 hover:border-white/20'
                }`}
              >
                <span>Lower-Third Title</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${showLowerThird ? 'bg-[#4E6DF7] text-white' : 'bg-white/10'}`}>
                  {showLowerThird ? 'ON STAGE' : 'OFF'}
                </span>
              </button>

              {/* Countdown Clock Toggle */}
              <button
                onClick={() => setShowCountdownOverlay(!showCountdownOverlay)}
                className={`w-full p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                  showCountdownOverlay
                    ? 'bg-orange-500/20 border-orange-500 text-white shadow-md'
                    : 'bg-white/5 border-white/10 text-white/60 hover:border-white/20'
                }`}
              >
                <span>Stage Countdown Clock</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${showCountdownOverlay ? 'bg-orange-500 text-white' : 'bg-white/10'}`}>
                  {showCountdownOverlay ? 'VISIBLE' : 'HIDDEN'}
                </span>
              </button>

              {/* Poll Overlay Toggle */}
              <button
                onClick={() => setShowStagePoll(!showStagePoll)}
                className={`w-full p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                  showStagePoll
                    ? 'bg-purple-500/20 border-purple-500 text-white shadow-md'
                    : 'bg-white/5 border-white/10 text-white/60 hover:border-white/20'
                }`}
              >
                <span>Push Live Poll to Stage</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${showStagePoll ? 'bg-purple-500 text-white' : 'bg-white/10'}`}>
                  {showStagePoll ? 'ACTIVE' : 'READY'}
                </span>
              </button>
            </div>
          </div>

          {/* Section: Countdown Clock Controller */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <span className="text-xs font-mono uppercase tracking-wider text-white/50 block">
              Clock Controller
            </span>
            <div className="p-4 rounded-2xl bg-[#14141F] border border-white/10 text-center space-y-3">
              <span className="text-4xl font-mono font-bold text-[#F4F1D6] tracking-tight">
                {formatTimer(timerSeconds)}
              </span>
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className="px-4 py-1.5 rounded-lg bg-[#4E6DF7] hover:bg-[#3D5DE8] text-xs font-semibold flex items-center gap-1.5"
                >
                  {isTimerRunning ? <Pause size={13} /> : <Play size={13} />}
                  <span>{isTimerRunning ? 'Pause' : 'Start'}</span>
                </button>
                <button
                  onClick={() => { setIsTimerRunning(false); setTimerSeconds(90); }}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/70"
                  title="Reset to 1:30"
                >
                  <RotateCcw size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* Section: Backstage Green Room */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-white/50">
              <span className="flex items-center gap-1.5">
                <Users size={13} className="text-emerald-400" />
                Green Room (3 Speakers)
              </span>
            </div>

            <div className="space-y-2.5">
              {greenRoomSpeakers.map((speaker, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border transition-all text-xs flex items-center justify-between ${
                    speaker.onStage
                      ? 'bg-emerald-500/10 border-emerald-500/40 ring-1 ring-emerald-500/20'
                      : 'bg-white/5 border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <img
                      src={speaker.img}
                      alt={speaker.name}
                      className="w-8 h-8 rounded-full object-cover ring-1 ring-white/20"
                    />
                    <div>
                      <p className="font-semibold text-white leading-tight">{speaker.name}</p>
                      <p className="text-[10px] text-white/40">{speaker.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => toggleSpeakerMic(idx)}
                      className={`p-1 rounded ${speaker.micOn ? 'text-emerald-400' : 'text-red-400 bg-red-500/20'}`}
                      title={speaker.micOn ? 'Mute' : 'Unmute'}
                    >
                      {speaker.micOn ? <Mic size={12} /> : <MicOff size={12} />}
                    </button>
                    <button
                      onClick={() => toggleSpeakerCam(idx)}
                      className={`p-1 rounded ${speaker.camOn ? 'text-emerald-400' : 'text-red-400 bg-red-500/20'}`}
                      title={speaker.camOn ? 'Turn off camera' : 'Turn on camera'}
                    >
                      {speaker.camOn ? <Video size={12} /> : <VideoOff size={12} />}
                    </button>
                    <button
                      onClick={() => toggleSpeakerStage(idx)}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-all ${
                        speaker.onStage
                          ? 'bg-emerald-500 text-white'
                          : 'bg-white/10 hover:bg-white/20 text-white/70'
                      }`}
                    >
                      {speaker.onStage ? 'On Stage' : 'Push'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </aside>

        {/* Center Column: Live Broadcast Stage Screen (6 cols) */}
        <main className="lg:col-span-6 bg-[#000000] p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden">
          
          {/* Main Broadcast Video Canvas */}
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[16/9.5] w-full bg-[#12121A] border border-white/15 shadow-2xl my-auto">
            
            {/* Live Video Presentation Stream */}
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
              alt="Live Stage Stream"
              className="w-full h-full object-cover object-center brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

            {/* Stage Watermark (Top Left) */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center p-1.5">
                <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-white" strokeWidth="12" strokeLinecap="round">
                  <path d="M22 55 Q22 22 50 22 Q78 22 78 55 Q78 80 50 80 Q32 80 32 64 Q32 48 50 48 Q64 48 64 62" />
                </svg>
              </div>
              <span className="text-xs font-bold font-mono tracking-wider uppercase text-white/90">
                {userCompany}
              </span>
            </div>

            {/* Stage Countdown Overlay (Center Stage) */}
            {showCountdownOverlay && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 animate-in fade-in duration-300">
                <div className="text-center">
                  <span className="text-6xl sm:text-8xl md:text-9xl font-serif italic text-[#F4F1D6] drop-shadow-2xl">
                    {formatTimer(timerSeconds)}
                  </span>
                  <p className="text-xs sm:text-sm font-sans uppercase tracking-widest text-white/70 mt-1">
                    Next Session Starting
                  </p>
                </div>
              </div>
            )}

            {/* Lower-Third Graphic (Bottom Left) */}
            {showLowerThird && (
              <div className="absolute bottom-6 left-6 z-20 animate-in slide-in-from-bottom-4 duration-300">
                <div className="rounded-2xl bg-black/80 backdrop-blur-md border border-white/20 px-4 py-3 shadow-2xl flex items-center gap-3">
                  <div className="w-2.5 h-10 rounded-full bg-[#4E6DF7]" />
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-tight">
                      {activeSpeakerOnStage}
                    </h4>
                    <p className="text-xs text-white/60">
                      Keynote Speaker • {userCompany}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Interactive Poll Overlay (Bottom Right) */}
            {showStagePoll && (
              <div className="absolute bottom-6 right-6 z-20 w-64 rounded-2xl bg-black/85 backdrop-blur-md border border-purple-500/50 p-4 text-xs shadow-2xl space-y-2 animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between text-[10px] text-white/50 border-b border-white/10 pb-1.5">
                  <span className="text-purple-400 font-bold">• STAGE POLL</span>
                  <span>128 votes</span>
                </div>
                <p className="font-semibold text-white">How excited are you for the product rollout?</p>
                <div className="space-y-1 text-[11px]">
                  <div className="p-1.5 rounded bg-white/10 flex justify-between">
                    <span>Extremely 🚀</span>
                    <span className="font-bold text-[#E5F973]">74%</span>
                  </div>
                  <div className="p-1.5 rounded bg-white/5 flex justify-between text-white/60">
                    <span>Somewhat 👍</span>
                    <span>26%</span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Quick Production Banner */}
          <div className="mt-4 p-3 rounded-2xl bg-[#101018] border border-white/10 flex items-center justify-between text-xs text-white/60">
            <span className="flex items-center gap-1.5">
              <Eye size={14} className="text-emerald-400" />
              Broadcasting at 1080p 60fps • 0 dropped frames
            </span>
            <button
              onClick={() => confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } })}
              className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold transition-all flex items-center gap-1"
            >
              <Sparkles size={12} className="text-[#E5F973]" />
              <span>Celebrate Stage</span>
            </button>
          </div>

        </main>

        {/* Right Column: Live Audience Chat & Reactions (3 cols) */}
        <aside className="lg:col-span-3 bg-[#0D0D14] border-l border-white/10 flex flex-col justify-between overflow-hidden">
          
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
              <MessageSquare size={14} className="text-[#4E6DF7]" />
              <span>Audience Stream</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 space-y-3 overflow-y-auto">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-xs space-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#4E6DF7]">{msg.user}</span>
                  <span className="text-[10px] text-white/40">{msg.time}</span>
                </div>
                <p className="text-white/80 leading-relaxed">{msg.text}</p>
              </div>
            ))}
          </div>

          {/* Send Chat Form */}
          <div className="p-3 border-t border-white/10 bg-[#12121C]">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <input
                type="text"
                value={newMsg}
                onChange={(e) => setNewMsg(e.target.value)}
                placeholder="Post as Producer..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#4E6DF7]"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-[#4E6DF7] hover:bg-[#3D5DE8] text-white transition-colors"
                aria-label="Send"
              >
                <Send size={13} />
              </button>
            </form>
          </div>

        </aside>

      </div>

    </div>
  );
}
