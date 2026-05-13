'use client';
import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
  title?: string;
  showSearch?: boolean;
}

export function AppShell({ children, title, showSearch = true }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F8FAFC' }}>
      <Sidebar onCollapse={setCollapsed} />
      <div
        style={{
          marginLeft: collapsed ? 72 : 240,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          transition: 'margin-left 0.3s ease',
          minWidth: 0,
        }}
      >
        <Navbar title={title} showSearch={showSearch} />
        <main style={{ flex: 1, padding: '24px', overflowX: 'hidden' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
