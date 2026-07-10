import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Settings, X, ShieldCheck } from 'lucide-react';

// Mock conversation stages
const STAGES = [
  { id: 'goals', label: 'Understanding Goals' },
  { id: 'risk', label: 'Assessing Risk' },
  { id: 'timeline', label: 'Clarifying Timeline' },
  { id: 'finalizing', label: 'Finalizing Profile' }
];

export default function Assessment() {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [messages, setMessages] = useState<{role: 'ai' | 'user', text: string}[]>([
    { role: 'ai', text: "Hi there. I'm Aura. To get started, could you tell me a little bit about what you're saving for?" }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Mock progression for demonstration purposes
  useEffect(() => {
    if (messages.length === 2) {
      setIsAiTyping(true);
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'ai', text: "That's a great goal. How would you feel if your portfolio dropped by 10% in a single month?" }]);
        setIsAiTyping(false);
        setCurrentStageIndex(1);
      }, 2000);
    } else if (messages.length === 4) {
      setIsAiTyping(true);
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'ai', text: "I understand. To align with that risk tolerance, when do you plan to use this money?" }]);
        setIsAiTyping(false);
        setCurrentStageIndex(2);
      }, 2000);
    } else if (messages.length === 6) {
      setIsAiTyping(true);
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'ai', text: "Got it. I have enough information to build your profile and generate your educational report." }]);
        setIsAiTyping(false);
        setCurrentStageIndex(3);
        
        // Auto navigate to processing after a brief pause
        setTimeout(() => {
          navigate('/processing');
        }, 3000);
      }, 2000);
    }
  }, [messages, navigate]);

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Simulate listening and then user responding
      setTimeout(() => {
        setIsRecording(false);
        setMessages(prev => [...prev, { 
          role: 'user', 
          text: messages.length === 1 ? "I'm looking to buy a house in about five years." : 
                messages.length === 3 ? "I'd be a bit worried, but I wouldn't sell immediately." : 
                "In roughly five to seven years."
        }]);
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  const progressPercentage = ((currentStageIndex + 1) / STAGES.length) * 100;

  return (
    <div
      style={{ backgroundColor: 'var(--theme-bg)' }}
      className="h-screen flex flex-col font-sans overflow-hidden antialiased"
    >
      {/* Top Navigation */}
      <header
        style={{ backgroundColor: 'var(--theme-surface)', borderBottomColor: 'var(--theme-border)' }}
        className="border-b px-6 py-4 flex items-center justify-between shrink-0"
      >
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/')}
            style={{ color: 'var(--theme-text-muted)' }}
            className="p-2 rounded-lg transition-colors cursor-pointer hover:opacity-70"
          >
            <X size={18} />
          </button>
          
          <div className="flex flex-col">
            <span style={{ color: 'var(--theme-brand)' }} className="text-[10px] font-bold uppercase tracking-[0.1em]">
              {STAGES[currentStageIndex].label}
            </span>
            <div className="flex items-center gap-2 mt-1">
              <div style={{ backgroundColor: 'var(--theme-border)' }} className="w-28 h-1 rounded-full overflow-hidden">
                <motion.div 
                  style={{ backgroundColor: 'var(--theme-brand)' }}
                  className="h-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
              <span style={{ color: 'var(--theme-text-soft)' }} className="text-[10.5px] font-semibold">{Math.round(progressPercentage)}%</span>
            </div>
          </div>
        </div>
        
        <button style={{ color: 'var(--theme-text-muted)' }} className="p-2 rounded-lg transition-colors cursor-pointer hover:opacity-70">
          <Settings size={18} />
        </button>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col gap-5 max-w-2xl mx-auto w-full pb-36">
        <div className="flex flex-col items-center justify-center mb-8 pt-4">
          <div
            style={{ backgroundColor: 'var(--theme-brand-light)', borderColor: 'var(--theme-brand)', color: 'var(--theme-brand)' }}
            className="w-10 h-10 border text-brand rounded-lg flex items-center justify-center mb-4"
          >
            <ShieldCheck className="w-5 h-5" strokeWidth={2.25} />
          </div>
          <h2 style={{ color: 'var(--theme-text)' }} className="font-serif text-xl font-semibold tracking-tight">Let's build your profile</h2>
          <p style={{ color: 'var(--theme-text-muted)' }} className="text-xs text-center max-w-xs mt-1.5 leading-relaxed">
            Speak naturally. We'll adapt follow-up prompts dynamically based on what you share.
          </p>
        </div>

        <AnimatePresence>
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                style={
                  msg.role === 'user'
                    ? { backgroundColor: 'var(--theme-text)', color: 'var(--theme-bg)' }
                    : { backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)', color: 'var(--theme-text)' }
                }
                className={`max-w-[85%] sm:max-w-[75%] p-4 rounded-xl text-xs sm:text-[13.5px] leading-relaxed ${
                  msg.role === 'ai' ? 'border shadow-sm' : ''
                }`}
              >
                <p>{msg.text}</p>
              </div>
            </motion.div>
          ))}
          
          {isAiTyping && (
            <motion.div 
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-start"
            >
              <div style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }} className="border p-4 rounded-xl shadow-sm flex items-center gap-1.5 h-11">
                <motion.div style={{ backgroundColor: 'var(--theme-border)' }} className="w-1.5 h-1.5 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                <motion.div style={{ backgroundColor: 'var(--theme-border)' }} className="w-1.5 h-1.5 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
                <motion.div style={{ backgroundColor: 'var(--theme-border)' }} className="w-1.5 h-1.5 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Audio Interaction Control */}
      <div
        style={{
          background: `linear-gradient(to top, var(--theme-bg) 40%, transparent)`,
        }}
        className="absolute bottom-0 left-0 right-0 p-6 pt-12 flex justify-center pointer-events-none"
      >
        <div className="pointer-events-auto relative">
          {isRecording && (
            <motion.div 
              style={{ backgroundColor: 'var(--theme-brand-light)' }}
              className="absolute -inset-3 rounded-full z-0"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            />
          )}
          <button
            onClick={toggleRecording}
            disabled={isAiTyping}
            style={isRecording
              ? { backgroundColor: 'var(--theme-brand)', color: 'white' }
              : { backgroundColor: 'var(--theme-text)', color: 'var(--theme-bg)' }
            }
            className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center transition-all cursor-pointer disabled:opacity-50"
          >
            {isRecording ? <MicOff size={24} /> : <Mic size={24} />}
          </button>
        </div>
      </div>
    </div>
  );
}
