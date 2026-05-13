'use client';
import Link from 'next/link';
import { ArrowRight, Sparkles, Globe2, BarChart3, Calendar, Shield, Zap, Star, Plane, CheckCircle2 } from 'lucide-react';
import { destinations } from '@/lib/mockData';

const features = [
  { icon: Sparkles, title: 'AI Itinerary Builder', desc: 'Describe your dream trip and our AI crafts a detailed day-by-day plan in seconds.', color: '#3B82F6', bg: '#EFF6FF' },
  { icon: Globe2, title: 'Explore 195+ Destinations', desc: 'Rich destination guides with insider tips, best seasons, and curated highlights.', color: '#8B5CF6', bg: '#F5F3FF' },
  { icon: BarChart3, title: 'Smart Budget Tracker', desc: 'Track expenses, set budgets, and get spending insights in real-time.', color: '#14B8A6', bg: '#F0FDFA' },
  { icon: Calendar, title: 'Visual Timeline', desc: 'Beautiful drag-and-drop itinerary timeline to plan every detail of your trip.', color: '#F59E0B', bg: '#FFFBEB' },
  { icon: Shield, title: 'Trip Protection', desc: 'Travel insurance integration and emergency contact management built-in.', color: '#EF4444', bg: '#FFF1F2' },
  { icon: Zap, title: 'Instant Booking Links', desc: 'One-click access to flights, hotels, and activities from your itinerary.', color: '#F97316', bg: '#FFF7ED' },
];

const plans = [
  { name: 'Explorer', price: 0, desc: 'Perfect for casual travelers', features: ['3 trips/month', 'Basic itineraries', '50+ destinations', 'Budget tracking'], cta: 'Start Free', highlight: false },
  { name: 'Wanderer', price: 12, desc: 'For the frequent traveler', features: ['Unlimited trips', 'AI itinerary builder', 'All destinations', 'Advanced analytics', 'Priority support', 'Offline access'], cta: 'Start 14-day Trial', highlight: true },
  { name: 'Nomad', price: 29, desc: 'For travel professionals', features: ['Everything in Wanderer', 'Team collaboration', 'Client management', 'Custom branding', 'API access', 'Dedicated support'], cta: 'Contact Sales', highlight: false },
];

const testimonials = [
  { name: 'Sarah Chen', role: 'Digital Nomad', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80', text: 'Planora completely changed how I travel. The AI builds better itineraries in seconds than I could in hours.' },
  { name: 'Marcus Reid', role: 'Travel Blogger', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80', text: "I've tried every travel app. Planora is the only one that actually feels like a premium product." },
  { name: 'Yuki Tanaka', role: 'Photographer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&q=80', text: 'The destination cards are beautiful and the timeline view is exactly what I needed for photo trips.' },
];

export default function LandingPage() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#F8FAFC', overflowX: 'hidden' }}>
      {/* Navbar */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, padding: '16px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(16px)', borderRadius: 16, padding: '12px 24px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', border: '1px solid rgba(255,255,255,0.8)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(59,130,246,0.4)' }}>
              <Plane size={16} color="white" />
            </div>
            <span style={{ fontWeight: 800, fontSize: 20, color: '#1E293B' }}>Planora</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Link href="/dashboard" style={{ textDecoration: 'none', padding: '8px 18px', borderRadius: 10, fontSize: 14, fontWeight: 600, color: '#64748B', border: '1px solid #E2E8F0', background: 'white' }}>
              Sign in
            </Link>
            <Link href="/onboarding" style={{ textDecoration: 'none', padding: '8px 18px', borderRadius: 10, fontSize: 14, fontWeight: 600, color: 'white', background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', boxShadow: '0 4px 14px rgba(59,130,246,0.35)' }}>
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '120px 24px 80px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 30%, rgba(59,130,246,0.1) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.08) 0%, transparent 60%), radial-gradient(ellipse at 50% 80%, rgba(20,184,166,0.06) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', maxWidth: 860, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 18px', borderRadius: 99, background: 'white', border: '1px solid #DBEAFE', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', marginBottom: 32 }}>
            <Sparkles size={14} color="#3B82F6" />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#475569' }}>AI-Powered Travel Planning is here</span>
            <ArrowRight size={13} color="#94A3B8" />
          </div>

          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(48px, 8vw, 88px)', fontWeight: 900, color: '#0F172A', lineHeight: 1.05, marginBottom: 24, letterSpacing: '-0.02em' }}>
            Plan trips that feel like{' '}
            <span style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6, #14B8A6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontStyle: 'italic' }}>
              magic
            </span>
          </h1>

          <p style={{ fontSize: 18, color: '#64748B', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Planora combines AI itinerary building, smart budgeting, and beautiful destination discovery into one premium travel experience.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
            <Link href="/onboarding" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 14, background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', color: 'white', fontWeight: 700, fontSize: 16, boxShadow: '0 8px 28px rgba(59,130,246,0.4)' }}>
              Start planning for free <ArrowRight size={18} />
            </Link>
            <Link href="/dashboard" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 14, background: 'white', color: '#1E293B', fontWeight: 700, fontSize: 16, border: '1px solid #E2E8F0', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              View Dashboard
            </Link>
          </div>

          <div style={{ marginTop: 48, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex' }}>
              {testimonials.map((t, i) => (
                <img key={i} src={t.avatar} alt={t.name} style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover', border: '2px solid white', marginLeft: i ? -8 : 0 }} />
              ))}
            </div>
            <div style={{ fontSize: 14, color: '#64748B' }}>
              <span style={{ fontWeight: 700, color: '#1E293B' }}>120,000+</span> travelers trust Planora
              <span style={{ margin: '0 8px', color: '#CBD5E1' }}>·</span>
              <span style={{ color: '#F59E0B', fontWeight: 700 }}>★ 4.9</span>
              <span style={{ color: '#94A3B8' }}> (12k reviews)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div style={{ background: 'white', borderTop: '1px solid #F1F5F9', borderBottom: '1px solid #F1F5F9', padding: '32px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', textAlign: 'center', gap: 24 }}>
          {[['120K+', 'Active Travelers'], ['840K+', 'Trips Planned'], ['195+', 'Destinations'], ['4.9★', 'Avg Rating']].map(([val, label]) => (
            <div key={label}>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#1E293B' }}>{val}</div>
              <div style={{ fontSize: 13, color: '#94A3B8', marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <section id="features" style={{ padding: '96px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: '#0F172A', marginBottom: 16 }}>Everything you need to travel smarter</h2>
            <p style={{ fontSize: 17, color: '#64748B', maxWidth: 480, margin: '0 auto' }}>Powerful tools for the modern traveler, beautifully designed.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {features.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} style={{ padding: 28, borderRadius: 20, background: 'white', border: '1px solid #F1F5F9', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                  <Icon size={24} color={color} />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: '#1E293B', marginBottom: 10 }}>{title}</h3>
                <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.6, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section id="destinations" style={{ padding: '96px 24px', background: '#0F172A' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: 'white', marginBottom: 16 }}>Explore the world</h2>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.6)' }}>195+ destinations with curated guides and insider tips.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
            {destinations.slice(0, 4).map(dest => (
              <Link key={dest.id} href="/explore" style={{ textDecoration: 'none' }}>
                <div style={{ borderRadius: 20, overflow: 'hidden', position: 'relative', height: 280, cursor: 'pointer' }}>
                  <img src={dest.image} alt={dest.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                    onMouseEnter={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)'}
                    onMouseLeave={e => (e.currentTarget as HTMLImageElement).style.transform = 'none'} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)' }} />
                  <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: 'white', marginBottom: 4 }}>{dest.name}</div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>{dest.country} · ${dest.avgCost}/day</div>
                  </div>
                  {dest.trending && (
                    <div style={{ position: 'absolute', top: 12, right: 12, padding: '4px 10px', borderRadius: 20, background: '#F59E0B', color: 'white', fontSize: 11, fontWeight: 700 }}>
                      Trending
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/explore" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.2)', color: 'white', fontWeight: 600, fontSize: 15 }}>
              Explore all destinations <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '96px 24px', background: 'white' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: '#0F172A', textAlign: 'center', marginBottom: 56 }}>Loved by travelers worldwide</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
            {testimonials.map(t => (
              <div key={t.name} style={{ padding: 28, borderRadius: 20, border: '1px solid #F1F5F9', background: '#FAFBFD', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} color="#F59E0B" fill="#F59E0B" />)}
                </div>
                <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.7, marginBottom: 20 }}>&ldquo;{t.text}&rdquo;</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img src={t.avatar} alt={t.name} style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B' }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: '#94A3B8' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: '96px 24px', background: '#F8FAFC' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: '#0F172A', marginBottom: 16 }}>Simple, transparent pricing</h2>
            <p style={{ fontSize: 17, color: '#64748B' }}>Start free. Upgrade when you're ready.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24, alignItems: 'start' }}>
            {plans.map(plan => (
              <div key={plan.name} style={{ padding: 32, borderRadius: 24, background: plan.highlight ? 'linear-gradient(135deg, #3B82F6, #8B5CF6)' : 'white', border: plan.highlight ? 'none' : '1px solid #E2E8F0', boxShadow: plan.highlight ? '0 20px 60px rgba(59,130,246,0.35)' : '0 2px 12px rgba(0,0,0,0.05)', transform: plan.highlight ? 'scale(1.04)' : 'none' }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: plan.highlight ? 'white' : '#1E293B', marginBottom: 6 }}>{plan.name}</div>
                <div style={{ fontSize: 13, color: plan.highlight ? 'rgba(255,255,255,0.75)' : '#94A3B8', marginBottom: 24 }}>{plan.desc}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 28 }}>
                  <span style={{ fontSize: 42, fontWeight: 900, color: plan.highlight ? 'white' : '#1E293B' }}>${plan.price}</span>
                  <span style={{ fontSize: 14, color: plan.highlight ? 'rgba(255,255,255,0.7)' : '#94A3B8' }}>/month</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                  {plan.features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <CheckCircle2 size={16} color={plan.highlight ? 'rgba(255,255,255,0.9)' : '#10B981'} />
                      <span style={{ fontSize: 14, color: plan.highlight ? 'rgba(255,255,255,0.9)' : '#475569' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link href="/onboarding" style={{ textDecoration: 'none', display: 'block', textAlign: 'center', padding: '12px 24px', borderRadius: 12, background: plan.highlight ? 'white' : '#3B82F6', color: plan.highlight ? '#3B82F6' : 'white', fontWeight: 700, fontSize: 15 }}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '96px 24px', background: 'linear-gradient(135deg, #3B82F6, #8B5CF6, #14B8A6)', textAlign: 'center' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, color: 'white', marginBottom: 20 }}>Ready to travel smarter?</h2>
        <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.85)', marginBottom: 40, maxWidth: 480, margin: '0 auto 40px' }}>Join 120,000+ travelers who plan better trips with Planora.</p>
        <Link href="/onboarding" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, padding: '16px 36px', borderRadius: 16, background: 'white', color: '#3B82F6', fontWeight: 800, fontSize: 18, boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
          Start for free — no credit card <ArrowRight size={20} />
        </Link>
      </section>

      {/* Footer */}
      <footer style={{ background: '#0F172A', padding: '48px 24px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Plane size={14} color="white" />
          </div>
          <span style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>Planora</span>
        </div>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', margin: 0 }}>© 2025 Planora. Made with ❤️ for travelers everywhere.</p>
      </footer>
    </div>
  );
}
