'use client';
import { useState } from 'react';
import { Bell, Sun, Moon, Search } from 'lucide-react';
import { userProfile } from '@/lib/mockData';
import Link from 'next/link';

interface NavbarProps {
  title?: string;
  showSearch?: boolean;
}

export function Navbar({ title, showSearch = true }: NavbarProps) {
  const [dark, setDark] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header style={{
      height: 64,
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 16,
      background: 'rgba(255,255,255,0.9)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #F1F5F9',
      position: 'sticky',
      top: 0,
      zIndex: 30,
      flexShrink: 0,
    }}>
      {title && (
        <h1 style={{ fontSize: 18, fontWeight: 700, color: '#1E293B', margin: 0, whiteSpace: 'nowrap', flexShrink: 0 }}>
          {title}
        </h1>
      )}

      {showSearch && (
        <div style={{ flex: 1, maxWidth: 360, position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
          <input
            placeholder="Search destinations, trips…"
            style={{
              width: '100%',
              padding: '9px 12px 9px 38px',
              borderRadius: 12,
              border: '1px solid #E2E8F0',
              background: '#F8FAFC',
              fontSize: 14,
              color: '#1E293B',
              outline: 'none',
            }}
          />
        </div>
      )}

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Dark mode */}
        <button onClick={toggleDark} style={{ width: 38, height: 38, borderRadius: 10, border: 'none', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748B' }}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            style={{ width: 38, height: 38, borderRadius: 10, border: 'none', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748B', position: 'relative' }}
          >
            <Bell size={18} />
            <span style={{ position: 'absolute', top: 8, right: 8, width: 7, height: 7, borderRadius: '50%', background: '#EF4444', border: '2px solid white' }} />
          </button>

          {notifOpen && (
            <div style={{ position: 'absolute', right: 0, top: '100%', marginTop: 8, width: 300, background: 'white', borderRadius: 16, border: '1px solid #E2E8F0', boxShadow: '0 20px 60px rgba(0,0,0,0.12)', zIndex: 50, overflow: 'hidden' }}>
              <div style={{ padding: '14px 16px', borderBottom: '1px solid #F1F5F9' }}>
                <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#1E293B' }}>Notifications</h3>
              </div>
              {[
                { title: 'Trip reminder', body: 'Santorini trip starts in 14 days!', time: '2h ago', dot: '#3B82F6' },
                { title: 'New destination', body: 'Tokyo added to your wishlist.', time: '1d ago', dot: '#8B5CF6' },
                { title: 'Budget alert', body: 'Kyoto trip spent 80% of budget.', time: '3d ago', dot: '#F59E0B' },
              ].map((n, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 16px', borderBottom: i < 2 ? '1px solid #F8FAFC' : 'none', cursor: 'pointer' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: n.dot, flexShrink: 0, marginTop: 4 }} />
                  <div>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{n.title}</p>
                    <p style={{ margin: '2px 0 0', fontSize: 12, color: '#64748B' }}>{n.body}</p>
                    <p style={{ margin: '2px 0 0', fontSize: 11, color: '#94A3B8' }}>{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Avatar */}
        <Link href="/profile">
          <img
            src={userProfile.avatar}
            alt={userProfile.name}
            style={{ width: 36, height: 36, borderRadius: 10, objectFit: 'cover', border: '2px solid #DBEAFE', cursor: 'pointer' }}
          />
        </Link>
      </div>
    </header>
  );
}
