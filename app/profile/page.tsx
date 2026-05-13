'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Edit3, Globe2, Map, Plane, Award, Check } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/Button';
import { TripCard } from '@/components/ui/TripCard';
import { userProfile, trips } from '@/lib/mockData';
import { cn } from '@/lib/utils';

const statCards = [
  { icon: Map, label: 'Trips Completed', value: userProfile.tripsCompleted, color: 'from-blue-500 to-blue-600' },
  { icon: Globe2, label: 'Countries', value: userProfile.countriesVisited, color: 'from-violet-500 to-violet-600' },
  { icon: Plane, label: 'Miles Flown', value: `${(userProfile.totalMiles / 1000).toFixed(0)}K`, color: 'from-teal-500 to-teal-600' },
  { icon: Award, label: 'Badges Earned', value: userProfile.badges.filter(b => b.earned).length, color: 'from-orange-500 to-orange-600' },
];

const preferenceOptions = {
  style: ['Adventure', 'Cultural', 'Relaxation', 'Food', 'Photography', 'Luxury'],
  accommodation: ['Hostels', 'Boutique Hotels', 'Luxury Hotels', 'Airbnb', 'Camping'],
  interests: ['Food', 'Hiking', 'Architecture', 'Photography', 'Music', 'Art', 'Sports'],
};

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'trips' | 'badges' | 'preferences'>('trips');
  const [editing, setEditing] = useState(false);

  return (
    <AppShell showSearch={false}>
      {/* Profile header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl overflow-hidden mb-6"
      >
        {/* Cover */}
        <div className="h-44 bg-gradient-to-br from-blue-400 via-violet-500 to-teal-400 relative">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E\")" }} />
        </div>

        {/* Profile info */}
        <div className="bg-white border border-slate-100 shadow-md px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4 -mt-12">
              <div className="relative">
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-xl"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-teal-500 border-2 border-white flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              </div>
              <div className="pb-1">
                <h1 className="font-display text-2xl font-black text-slate-900">{userProfile.name}</h1>
                <div className="flex items-center gap-3 text-sm text-slate-400 mt-0.5">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{userProfile.location}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />Joined {userProfile.joinDate}</span>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              icon={<Edit3 className="w-4 h-4" />}
              onClick={() => setEditing(!editing)}
              className="self-start sm:self-auto mt-2 sm:mt-0"
            >
              {editing ? 'Save Profile' : 'Edit Profile'}
            </Button>
          </div>

          <p className="text-slate-500 text-sm mt-4 leading-relaxed max-w-lg">{userProfile.bio}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {userProfile.preferences.style.map(style => (
              <span key={style} className="px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-600 border border-blue-100">
                {style}
              </span>
            ))}
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-600 border border-teal-100 capitalize">
              {userProfile.preferences.budget} budget
            </span>
          </div>
        </div>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3 }}
            className="p-5 rounded-2xl bg-white border border-slate-100 shadow-md hover:shadow-xl transition-all">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-md`}>
              <stat.icon className="w-5 h-5 text-white" />
            </div>
            <div className="text-2xl font-black text-slate-900">{stat.value}</div>
            <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 rounded-2xl mb-6 w-fit">
        {(['trips', 'badges', 'preferences'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={cn('px-5 py-2 rounded-xl text-sm font-medium transition-all capitalize', tab === activeTab ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'trips' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trips.map((trip, i) => (
              <motion.div key={trip.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <TripCard trip={trip} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === 'badges' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {userProfile.badges.map((badge, i) => (
              <motion.div key={badge.id} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.05 }}
                className={cn(
                  'p-5 rounded-2xl border text-center transition-all',
                  badge.earned
                    ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100 shadow-md'
                    : 'bg-slate-50 border-slate-100 opacity-50 grayscale'
                )}>
                <div className="text-4xl mb-3">{badge.icon}</div>
                <div className="font-bold text-slate-800 text-sm mb-1">{badge.name}</div>
                <div className="text-xs text-slate-400">{badge.description}</div>
                {badge.earned && (
                  <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-medium">
                    <Check className="w-3 h-3" /> Earned
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === 'preferences' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(preferenceOptions).map(([key, options]) => {
              const userPref = userProfile.preferences[key as keyof typeof userProfile.preferences] as string[];
              return (
                <div key={key} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-md">
                  <h3 className="font-bold text-slate-800 mb-4 capitalize">{key}</h3>
                  <div className="flex flex-wrap gap-2">
                    {options.map(opt => {
                      const selected = Array.isArray(userPref) ? userPref.includes(opt) : userPref === opt;
                      return (
                        <motion.button key={opt} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          className={cn('px-3.5 py-1.5 rounded-full text-sm font-medium transition-all border', selected ? 'bg-blue-500 text-white border-blue-500 shadow-md shadow-blue-200' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300')}>
                          {opt}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Budget preference */}
            <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-md">
              <h3 className="font-bold text-slate-800 mb-4">Budget Style</h3>
              <div className="flex gap-3">
                {['budget', 'mid-range', 'luxury'].map(b => (
                  <motion.button key={b} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className={cn('flex-1 py-3 rounded-xl text-sm font-medium transition-all border capitalize', userProfile.preferences.budget === b ? 'bg-teal-500 text-white border-teal-500 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-200')}>
                    {b}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AppShell>
  );
}
