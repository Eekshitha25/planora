'use client';
import { useState, useEffect } from 'react';
import { Plus, TrendingUp, Map, Globe2, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import { trips, destinations, userProfile } from '@/lib/mockData';
import { formatCurrency } from '@/lib/utils';

const stats = [
  { label: 'Trips Planned', value: 12, icon: Map, color: '#3B82F6', bg: '#EFF6FF' },
  { label: 'Countries', value: 28, icon: Globe2, color: '#8B5CF6', bg: '#F5F3FF' },
  { label: 'Miles', value: '84K', icon: TrendingUp, color: '#14B8A6', bg: '#F0FDFA' },
  { label: 'Days Planned', value: 94, icon: Calendar, color: '#F59E0B', bg: '#FFFBEB' },
];

const aiSuggestions = [
  { text: 'Best time to visit Bali is April–June. Book now for monsoon-free weather!', icon: '🌴' },
  { text: 'You have a budget gap — add your Santorini dinner reservations.', icon: '🍽️' },
  { text: 'Cherry blossom season in Japan is March 25–April 8. Your Kyoto dates were perfect!', icon: '🌸' },
];

function StatCard({ stat, delay }: { stat: typeof stats[0]; delay: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), delay); return () => clearTimeout(t); }, [delay]);
  return (
    <div style={{ padding: 24, borderRadius: 20, background: 'white', border: '1px solid #F1F5F9', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)', transition: 'all 0.4s ease' }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
        <stat.icon size={22} color={stat.color} />
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: '#1E293B', lineHeight: 1, marginBottom: 4 }}>{stat.value}</div>
      <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 500 }}>{stat.label}</div>
    </div>
  );
}

function TripCard({ trip }: { trip: typeof trips[0] }) {
  const pct = Math.round((trip.spent / trip.budget) * 100);
  const statusColor: Record<string, string> = { upcoming: '#3B82F6', completed: '#10B981', planning: '#F59E0B' };
  return (
    <Link href={`/trip/${trip.id}`} style={{ textDecoration: 'none' }}>
      <div style={{ borderRadius: 20, overflow: 'hidden', background: 'white', border: '1px solid #F1F5F9', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', cursor: 'pointer', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}
        onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'none'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'; }}>
        <div style={{ position: 'relative', height: 160, overflow: 'hidden' }}>
          <img src={trip.coverImage} alt={trip.destination} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }} />
          <div style={{ position: 'absolute', top: 12, right: 12, padding: '4px 10px', borderRadius: 20, background: statusColor[trip.status] || '#64748B', color: 'white', fontSize: 11, fontWeight: 600, textTransform: 'capitalize' }}>
            {trip.status}
          </div>
          <div style={{ position: 'absolute', bottom: 12, left: 12 }}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'white' }}>{trip.title}</h3>
            <p style={{ margin: '2px 0 0', fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>{trip.destination}</p>
          </div>
        </div>
        <div style={{ padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 12, color: '#94A3B8' }}>{trip.startDate} → {trip.endDate}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#1E293B' }}>{trip.days}d</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: '#64748B' }}>{formatCurrency(trip.spent)} / {formatCurrency(trip.budget)}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: pct > 80 ? '#EF4444' : '#3B82F6' }}>{pct}%</span>
          </div>
          <div style={{ height: 6, background: '#F1F5F9', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${pct}%`, background: pct > 80 ? 'linear-gradient(90deg,#EF4444,#F87171)' : 'linear-gradient(90deg,#3B82F6,#8B5CF6)', borderRadius: 99, transition: 'width 1s ease' }} />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function DashboardPage() {
  const nextTrip = trips.find(t => t.status === 'upcoming');
  const totalBudget = trips.reduce((s, t) => s + t.budget, 0);
  const totalSpent = trips.reduce((s, t) => s + t.spent, 0);
  const budgetPct = Math.round((totalSpent / totalBudget) * 100);

  return (
    <AppShell title="Dashboard">
      {/* Welcome Banner */}
      <div style={{ borderRadius: 24, overflow: 'hidden', marginBottom: 28, padding: 32, background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 60%, #14B8A6 100%)', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <p style={{ margin: '0 0 4px', fontSize: 14, color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>Welcome back 👋</p>
            <h2 style={{ margin: '0 0 6px', fontSize: 32, fontWeight: 900, color: 'white', fontFamily: "'Playfair Display', serif" }}>{userProfile.name}</h2>
            <p style={{ margin: 0, fontSize: 15, color: 'rgba(255,255,255,0.85)' }}>
              {nextTrip ? `Next: ${nextTrip.destination} · ${nextTrip.startDate}` : 'Ready to plan your next adventure?'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <Link href="/onboarding" style={{ textDecoration: 'none' }}>
              <button style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', borderRadius: 12, background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', color: 'white', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
                <Plus size={16} /> New Trip
              </button>
            </Link>
            <Link href="/explore" style={{ textDecoration: 'none' }}>
              <button style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', borderRadius: 12, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
                <Sparkles size={16} /> Explore
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16, marginBottom: 28 }}>
        {stats.map((stat, i) => <StatCard key={stat.label} stat={stat} delay={i * 80} />)}
      </div>

      {/* Budget Overview */}
      <div style={{ padding: 24, borderRadius: 20, background: 'white', border: '1px solid #F1F5F9', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', marginBottom: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: '#1E293B' }}>Budget Overview</h3>
          <span style={{ fontSize: 13, color: '#94A3B8' }}>All trips combined</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#1E293B' }}>{formatCurrency(totalSpent)}</div>
            <div style={{ fontSize: 13, color: '#94A3B8' }}>of {formatCurrency(totalBudget)}</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ height: 10, background: '#F1F5F9', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${budgetPct}%`, background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)', borderRadius: 99 }} />
            </div>
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#3B82F6' }}>{budgetPct}%</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
          {['upcoming', 'completed', 'planning'].map(status => {
            const trip = trips.find(t => t.status === status);
            return (
              <div key={status} style={{ padding: '12px 14px', borderRadius: 12, background: '#F8FAFC', border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: 11, color: '#94A3B8', textTransform: 'capitalize', marginBottom: 4 }}>{status}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B' }}>{formatCurrency(trip?.budget || 0)}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24 }}>
        {/* Trips */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: '#1E293B' }}>My Trips</h3>
            <Link href="/trip/1" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#3B82F6', fontWeight: 600 }}>
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {trips.map(trip => <TripCard key={trip.id} trip={trip} />)}
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* AI Insights */}
          <div style={{ padding: 20, borderRadius: 20, background: 'linear-gradient(135deg, #F5F3FF, #EFF6FF)', border: '1px solid #E0E7FF', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={18} color="white" />
              </div>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#1E293B' }}>AI Insights</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {aiSuggestions.map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, padding: '12px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.9)', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{s.icon}</span>
                  <p style={{ margin: 0, fontSize: 12, color: '#475569', lineHeight: 1.5 }}>{s.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Trending */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#1E293B' }}>Trending Now</h3>
              <Link href="/explore" style={{ textDecoration: 'none', fontSize: 13, color: '#3B82F6', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                Explore <ArrowRight size={13} />
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {destinations.filter(d => d.trending).slice(0, 3).map(dest => (
                <div key={dest.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 14, background: 'white', border: '1px solid #F1F5F9', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', cursor: 'pointer', transition: 'transform 0.15s ease' }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.transform = 'translateX(4px)'}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.transform = 'none'}>
                  <img src={dest.image} alt={dest.name} style={{ width: 48, height: 48, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }} />
                  <div style={{ flex: 1, overflow: 'hidden' }}>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{dest.name}, {dest.country}</p>
                    <p style={{ margin: '2px 0 0', fontSize: 11, color: '#94A3B8' }}>{dest.bestTime}</p>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#1E293B' }}>${dest.avgCost}/day</div>
                    <div style={{ fontSize: 11, color: '#F59E0B' }}>★ {dest.rating}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
