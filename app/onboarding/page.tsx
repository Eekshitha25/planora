'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, Check, Plane, Globe2, Wallet, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const travelStyles = [
  { id: 'adventure', label: 'Adventure', emoji: '🧗', desc: 'Hiking, surfing, extreme sports' },
  { id: 'cultural', label: 'Cultural', emoji: '🏛️', desc: 'History, museums, local life' },
  { id: 'relaxation', label: 'Relaxation', emoji: '🌴', desc: 'Beaches, spas, slow travel' },
  { id: 'food', label: 'Foodie', emoji: '🍜', desc: 'Cuisine, markets, wine tours' },
  { id: 'photography', label: 'Photography', emoji: '📸', desc: 'Scenic spots, golden hour' },
  { id: 'luxury', label: 'Luxury', emoji: '💎', desc: 'Fine dining, 5-star hotels' },
  { id: 'budget', label: 'Budget', emoji: '🎒', desc: 'Hostels, free attractions' },
  { id: 'family', label: 'Family', emoji: '👨‍👩‍👧', desc: 'Kid-friendly, safe destinations' },
];

const budgetOptions = [
  { id: 'budget', label: 'Budget', range: 'Under $100/day', icon: '💰', desc: 'Hostels, street food, public transport' },
  { id: 'mid-range', label: 'Mid-Range', range: '$100–$300/day', icon: '✈️', desc: 'Nice hotels, restaurants, occasional tours' },
  { id: 'luxury', label: 'Luxury', range: '$300+/day', icon: '🥂', desc: '5-star hotels, private transfers, fine dining' },
];

const dreamDests = [
  { id: '1', name: 'Japan', emoji: '🗾', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=300&q=80' },
  { id: '2', name: 'Italy', emoji: '🇮🇹', image: 'https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?w=300&q=80' },
  { id: '3', name: 'Greece', emoji: '🏛️', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=300&q=80' },
  { id: '4', name: 'Bali', emoji: '🌺', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=300&q=80' },
  { id: '5', name: 'Morocco', emoji: '🕌', image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=300&q=80' },
  { id: '6', name: 'New Zealand', emoji: '🦅', image: 'https://images.unsplash.com/photo-1508029682664-ada6cf1a2b7a?w=300&q=80' },
  { id: '7', name: 'Patagonia', emoji: '⛰️', image: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=300&q=80' },
  { id: '8', name: 'Spain', emoji: '💃', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=300&q=80' },
];

const steps = [
  { id: 1, title: 'Tell us about yourself', subtitle: 'How do you like to travel?', icon: Globe2 },
  { id: 2, title: 'Set your budget style', subtitle: 'What level of comfort suits you?', icon: Wallet },
  { id: 3, title: 'Dream destinations', subtitle: 'Where have you always wanted to go?', icon: Sparkles },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [styles, setStyles] = useState<string[]>([]);
  const [budget, setBudget] = useState('');
  const [dests, setDests] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const toggleStyle = (id: string) => setStyles(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  const toggleDest = (id: string) => setDests(prev => prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]);

  const canNext = step === 1 ? styles.length > 0 : step === 2 ? !!budget : dests.length > 0;

  const handleComplete = () => setCompleted(true);

  if (completed) {
    return (
      <div className="min-h-screen mesh-bg flex items-center justify-center px-6">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/30"
          >
            <Check className="w-12 h-12 text-white" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="font-display text-4xl font-black text-slate-900 mb-3">
            You're all set{name ? `, ${name}` : ''}! ✈️
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-slate-500 mb-8 text-lg">
            Your personalized travel experience is ready. Let's plan something incredible.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Link href="/dashboard">
              <Button variant="primary" size="xl" fullWidth iconRight={<ArrowRight className="w-5 h-5" />}>
                Go to Dashboard
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen mesh-bg flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shadow-lg">
            <Plane className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-xl text-slate-800 tracking-tight">Planora</span>
        </div>
        <Link href="/" className="text-sm text-slate-400 hover:text-slate-600 transition-colors">Skip</Link>
      </div>

      {/* Step progress */}
      <div className="px-6 pt-4 pb-2 max-w-xl mx-auto w-full">
        <div className="flex items-center gap-3">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center gap-3 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all duration-300 ${
                step > s.id ? 'bg-blue-500 text-white' : step === s.id ? 'bg-blue-500 text-white ring-4 ring-blue-100' : 'bg-slate-200 text-slate-400'
              }`}>
                {step > s.id ? <Check className="w-4 h-4" /> : s.id}
              </div>
              {i < steps.length - 1 && (
                <div className="flex-1 h-0.5 rounded-full bg-slate-200 overflow-hidden">
                  <motion.div animate={{ width: step > s.id ? '100%' : '0%' }} className="h-full bg-blue-500" transition={{ duration: 0.4 }} />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between">
          {steps.map(s => (
            <span key={s.id} className={`text-xs ${step === s.id ? 'text-blue-500 font-medium' : 'text-slate-400'}`}>{s.title.split(' ').slice(0, 2).join(' ')}</span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h1 className="font-display text-4xl font-black text-slate-900 mb-2">How do you like to travel?</h1>
                  <p className="text-slate-500">Pick all that apply — we'll personalize your experience.</p>
                </div>

                {/* Name input */}
                <div className="mb-6">
                  <input
                    type="text"
                    placeholder="Your first name (optional)"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {travelStyles.map(style => (
                    <motion.button
                      key={style.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => toggleStyle(style.id)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        styles.includes(style.id)
                          ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-100'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">{style.emoji}</div>
                      <div className="font-semibold text-slate-800 text-sm">{style.label}</div>
                      <div className="text-xs text-slate-400">{style.desc}</div>
                      {styles.includes(style.id) && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-3 right-3">
                          <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        </motion.div>
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h1 className="font-display text-4xl font-black text-slate-900 mb-2">What's your budget style?</h1>
                  <p className="text-slate-500">We'll tailor destination and accommodation recommendations.</p>
                </div>
                <div className="space-y-4">
                  {budgetOptions.map(opt => (
                    <motion.button
                      key={opt.id}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setBudget(opt.id)}
                      className={`w-full p-5 rounded-2xl border-2 text-left flex items-center gap-4 transition-all ${
                        budget === opt.id ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-100' : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="text-3xl">{opt.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-800">{opt.label}</span>
                          <span className="text-sm font-medium text-slate-500">{opt.range}</span>
                        </div>
                        <p className="text-sm text-slate-400 mt-0.5">{opt.desc}</p>
                      </div>
                      {budget === opt.id && (
                        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-white" />
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h1 className="font-display text-4xl font-black text-slate-900 mb-2">Dream destinations</h1>
                  <p className="text-slate-500">Select the places you've always wanted to visit.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {dreamDests.map((dest, i) => (
                    <motion.button
                      key={dest.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => toggleDest(dest.id)}
                      className={`relative rounded-2xl overflow-hidden border-3 transition-all ${
                        dests.includes(dest.id) ? 'ring-3 ring-blue-500 scale-[1.02]' : 'hover:scale-[1.01]'
                      }`}
                      style={{ height: 110 }}
                    >
                      <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 img-overlay-bottom" />
                      {dests.includes(dest.id) && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-2 right-2 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center shadow-lg">
                          <Check className="w-3.5 h-3.5 text-white" />
                        </motion.div>
                      )}
                      <div className="absolute bottom-2 left-3">
                        <span className="text-white font-bold text-sm">{dest.name}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <Button variant="ghost" size="lg" icon={<ArrowLeft className="w-4 h-4" />} onClick={() => setStep(s => s - 1)}>
                Back
              </Button>
            )}
            <div className="flex-1">
              {step < 3 ? (
                <Button variant="primary" size="lg" fullWidth iconRight={<ArrowRight className="w-4 h-4" />} onClick={() => setStep(s => s + 1)} disabled={!canNext}>
                  Continue
                </Button>
              ) : (
                <Button variant="primary" size="lg" fullWidth iconRight={<Sparkles className="w-4 h-4" />} onClick={handleComplete} disabled={!canNext}>
                  Build my travel profile
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
