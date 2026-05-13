'use client';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { destinations } from '@/lib/mockData';
import { Search, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';

const continents = ['All', 'Europe', 'Asia', 'Americas', 'Africa', 'Oceania'];
const tags = ['Beach', 'Culture', 'Adventure', 'Food', 'Nature', 'Luxury'];

export default function ExplorePage() {
  const [selectedContinent, setSelectedContinent] = useState('All');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [search, setSearch] = useState('');

  const filtered = destinations.filter(d => {
    if (selectedContinent !== 'All' && d.continent !== selectedContinent) return false;
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.country.toLowerCase().includes(search.toLowerCase())) return false;
    if (selectedTags.length > 0 && !selectedTags.some(t => d.tags?.includes(t))) return false;
    return true;
  });

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  return (
    <AppShell title="Explore">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ margin: '0 0 6px', fontSize: 26, fontWeight: 800, color: '#1E293B' }}>Discover your next destination</h2>
        <p style={{ margin: 0, fontSize: 15, color: '#94A3B8' }}>Browse {destinations.length} hand-picked destinations around the world</p>
      </div>

      {/* Search + Filters */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 28 }}>
        <div style={{ position: 'relative', maxWidth: 480 }}>
          <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search destinations…"
            style={{ width: '100%', padding: '12px 14px 12px 42px', borderRadius: 14, border: '1px solid #E2E8F0', background: 'white', fontSize: 15, color: '#1E293B', outline: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
          />
        </div>

        {/* Continent tabs */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {continents.map(c => (
            <button key={c} onClick={() => setSelectedContinent(c)} style={{ padding: '7px 18px', borderRadius: 99, fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s', background: selectedContinent === c ? 'linear-gradient(135deg, #3B82F6, #8B5CF6)' : 'white', color: selectedContinent === c ? 'white' : '#64748B', boxShadow: selectedContinent === c ? '0 4px 14px rgba(59,130,246,0.35)' : '0 1px 4px rgba(0,0,0,0.06)', border: selectedContinent === c ? '2px solid transparent' : '1px solid #E2E8F0' }}>
              {c}
            </button>
          ))}
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <SlidersHorizontal size={15} color="#94A3B8" />
          {tags.map(tag => (
            <button key={tag} onClick={() => toggleTag(tag)} style={{ padding: '5px 14px', borderRadius: 99, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: '1px solid', borderColor: selectedTags.includes(tag) ? '#3B82F6' : '#E2E8F0', background: selectedTags.includes(tag) ? '#EFF6FF' : 'white', color: selectedTags.includes(tag) ? '#3B82F6' : '#94A3B8' }}>
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 24px' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🌍</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: '#1E293B', margin: '0 0 8px' }}>No destinations found</h3>
          <p style={{ color: '#94A3B8', margin: 0 }}>Try adjusting your filters</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {filtered.map(dest => (
            <Link key={dest.id} href={`/trip/1`} style={{ textDecoration: 'none' }}>
              <div style={{ borderRadius: 20, overflow: 'hidden', background: 'white', border: '1px solid #F1F5F9', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', cursor: 'pointer', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 48px rgba(0,0,0,0.12)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'none'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'; }}>
                {/* Image */}
                <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                  <img src={dest.image} alt={dest.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)' }} />
                  {dest.trending && (
                    <div style={{ position: 'absolute', top: 12, left: 12, padding: '4px 10px', borderRadius: 20, background: '#F59E0B', color: 'white', fontSize: 11, fontWeight: 700 }}>🔥 Trending</div>
                  )}
                  <div style={{ position: 'absolute', top: 12, right: 12, padding: '4px 10px', borderRadius: 20, background: 'rgba(0,0,0,0.5)', color: 'white', fontSize: 11, fontWeight: 600 }}>★ {dest.rating}</div>
                </div>
                {/* Content */}
                <div style={{ padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <div>
                      <h3 style={{ margin: '0 0 2px', fontSize: 16, fontWeight: 700, color: '#1E293B' }}>{dest.name}</h3>
                      <p style={{ margin: 0, fontSize: 13, color: '#94A3B8' }}>{dest.country}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 14, fontWeight: 800, color: '#1E293B' }}>${dest.avgCost}</div>
                      <div style={{ fontSize: 11, color: '#94A3B8' }}>per day</div>
                    </div>
                  </div>
                  <p style={{ margin: '0 0 14px', fontSize: 13, color: '#64748B', lineHeight: 1.5 }}>{dest.description?.slice(0, 80)}…</p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {(dest.tags || []).slice(0, 3).map(tag => (
                      <span key={tag} style={{ padding: '3px 10px', borderRadius: 99, background: '#F1F5F9', fontSize: 11, fontWeight: 600, color: '#64748B' }}>{tag}</span>
                    ))}
                  </div>
                  <div style={{ marginTop: 12, fontSize: 12, color: '#94A3B8' }}>Best time: {dest.bestTime}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </AppShell>
  );
}
