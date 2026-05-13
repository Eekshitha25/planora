'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Map, Compass, User, ChevronLeft, ChevronRight,
  Plus, Settings, Plane
} from 'lucide-react';
import { userProfile } from '@/lib/mockData';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/explore', icon: Compass, label: 'Explore' },
  { href: '/trip/1', icon: Map, label: 'My Trips' },
  { href: '/profile', icon: User, label: 'Profile' },
];

interface SidebarProps {
  onCollapse?: (v: boolean) => void;
}

export function Sidebar({ onCollapse }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  const toggle = () => {
    const next = !collapsed;
    setCollapsed(next);
    onCollapse?.(next);
  };

  const w = collapsed ? 72 : 240;

  return (
    <aside style={{
      position: 'fixed', top: 0, left: 0, height: '100vh', width: w,
      background: '#ffffff', borderRight: '1px solid #E2E8F0',
      display: 'flex', flexDirection: 'column', zIndex: 40,
      transition: 'width 0.3s ease', overflow: 'hidden',
      boxShadow: '2px 0 12px rgba(0,0,0,0.05)',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '20px 16px', borderBottom: '1px solid #F1F5F9', flexShrink: 0 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 4px 12px rgba(59,130,246,0.35)' }}>
          <Plane size={18} color="white" />
        </div>
        {!collapsed && <span style={{ fontWeight: 700, fontSize: 18, color: '#1E293B', whiteSpace: 'nowrap', transition: 'opacity 0.2s' }}>Planora</span>}
      </div>

      {/* New Trip */}
      <div style={{ padding: '12px 12px 8px' }}>
        <Link href="/onboarding" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', gap: 8, padding: collapsed ? '10px' : '10px 14px', borderRadius: 12, background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', color: 'white', cursor: 'pointer', boxShadow: '0 4px 14px rgba(59,130,246,0.3)' }}>
            <Plus size={16} />
            {!collapsed && <span style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap' }}>New Trip</span>}
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
          return (
            <Link key={href} href={href} style={{ textDecoration: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', gap: 12, padding: collapsed ? '10px' : '10px 14px', borderRadius: 12, background: active ? '#EFF6FF' : 'transparent', color: active ? '#3B82F6' : '#64748B', cursor: 'pointer', transition: 'all 0.15s ease', fontWeight: active ? 600 : 500, fontSize: 14, whiteSpace: 'nowrap' }}>
                <Icon size={20} style={{ flexShrink: 0, color: active ? '#3B82F6' : '#94A3B8' }} />
                {!collapsed && <span>{label}</span>}
                {active && !collapsed && <div style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#3B82F6', flexShrink: 0 }} />}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ padding: '8px 12px 16px', borderTop: '1px solid #F1F5F9', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <button style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', gap: 12, padding: collapsed ? '10px' : '10px 14px', borderRadius: 12, background: 'transparent', color: '#64748B', cursor: 'pointer', border: 'none', width: '100%', fontSize: 14, fontWeight: 500 }}>
          <Settings size={20} style={{ flexShrink: 0, color: '#94A3B8' }} />
          {!collapsed && <span>Settings</span>}
        </button>
        <Link href="/profile" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', gap: 10, padding: '8px 10px', borderRadius: 12, cursor: 'pointer' }}>
            <img src={userProfile.avatar} alt={userProfile.name} style={{ width: 34, height: 34, borderRadius: 10, objectFit: 'cover', flexShrink: 0, border: '2px solid #DBEAFE' }} />
            {!collapsed && (
              <div style={{ overflow: 'hidden' }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#1E293B', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{userProfile.name}</p>
                <p style={{ fontSize: 11, color: '#94A3B8', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{userProfile.email}</p>
              </div>
            )}
          </div>
        </Link>
      </div>

      {/* Collapse toggle */}
      <button onClick={toggle} style={{ position: 'absolute', top: '50%', right: -12, transform: 'translateY(-50%)', width: 24, height: 24, borderRadius: '50%', background: '#ffffff', border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748B', zIndex: 10 }}>
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}
