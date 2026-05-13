'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, DollarSign, MapPin, Clock, ArrowLeft, Plus, Check, ChevronDown, ChevronUp, Plane, Pencil } from 'lucide-react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { trips } from '@/lib/mockData';
import { ItineraryItem } from '@/types';
import { cn, formatDate, formatCurrency, getStatusColor, getCategoryIcon, getBudgetPercent } from '@/lib/utils';

const categoryColors: Record<string, string> = {
  transport: 'border-blue-400 bg-blue-50',
  accommodation: 'border-violet-400 bg-violet-50',
  activity: 'border-teal-400 bg-teal-50',
  food: 'border-orange-400 bg-orange-50',
  culture: 'border-rose-400 bg-rose-50',
};

const categoryDots: Record<string, string> = {
  transport: 'bg-blue-500',
  accommodation: 'bg-violet-500',
  activity: 'bg-teal-500',
  food: 'bg-orange-500',
  culture: 'bg-rose-500',
};

interface ItineraryItemCardProps {
  item: ItineraryItem;
  isLast: boolean;
  onToggle: (id: string) => void;
}

function ItineraryItemCard({ item, isLast, onToggle }: ItineraryItemCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={cn('relative flex gap-4', !isLast && 'timeline-line pb-5')}>
      {/* Timeline dot */}
      <div className="flex flex-col items-center flex-shrink-0 z-10">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onToggle(item.id)}
          className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 bg-white shadow-md transition-all',
            item.completed ? 'border-teal-500' : 'border-slate-200'
          )}
        >
          {item.completed ? <Check className="w-4 h-4 text-teal-500" /> : <span>{getCategoryIcon(item.category)}</span>}
        </motion.button>
      </div>

      {/* Card */}
      <motion.div
        layout
        className={cn(
          'flex-1 rounded-2xl border-l-4 p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer mb-4',
          categoryColors[item.category],
          item.completed && 'opacity-60'
        )}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-slate-500">{item.time}</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-white/60 text-slate-600 capitalize">{item.category}</span>
              {item.duration && <span className="text-xs text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" />{item.duration}</span>}
            </div>
            <h4 className={cn('font-semibold text-slate-800 text-sm', item.completed && 'line-through')}>{item.title}</h4>
            <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.description}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {item.cost !== undefined && (
              <span className="text-sm font-bold text-slate-700">${item.cost}</span>
            )}
            {expanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-3 mt-3 border-t border-white/40 space-y-2">
                {item.address && (
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-slate-600">{item.address}</p>
                  </div>
                )}
                {item.tips && (
                  <div className="p-2.5 rounded-xl bg-white/50 border border-white/40">
                    <p className="text-xs font-semibold text-slate-600 mb-0.5">💡 Tip</p>
                    <p className="text-xs text-slate-600">{item.tips}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default function TripDetailPage() {
  const trip = trips[0];
  const [activeDay, setActiveDay] = useState(1);
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'itinerary' | 'overview' | 'budget'>('itinerary');

  const toggleItem = (id: string) => {
    setCompletedItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const currentDay = trip.itinerary.find(d => d.day === activeDay);
  const budgetPct = getBudgetPercent(trip.spent, trip.budget);

  const enrichedItems = (currentDay?.items || []).map(item => ({
    ...item,
    completed: completedItems.has(item.id)
  }));

  return (
    <AppShell showSearch={false}>
      {/* Back */}
      <Link href="/dashboard">
        <Button variant="ghost" size="sm" icon={<ArrowLeft className="w-4 h-4" />} className="mb-6">
          Dashboard
        </Button>
      </Link>

      {/* Hero */}
      <div className="relative h-64 rounded-3xl overflow-hidden mb-6">
        <img src={trip.coverImage} alt={trip.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 img-overlay-bottom" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <div className="flex items-end justify-between">
            <div>
              <span className={cn('inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 capitalize', getStatusColor(trip.status))}>
                {trip.status}
              </span>
              <h1 className="font-display text-4xl font-black text-white">{trip.title}</h1>
              <div className="flex items-center gap-1.5 text-white/75 text-sm mt-1">
                <MapPin className="w-4 h-4" />
                {trip.destination}, {trip.country}
              </div>
            </div>
            <Button variant="ghost" size="sm" icon={<Pencil className="w-3.5 h-3.5" />} onClick={() => setModalOpen(true)}
              className="bg-white/20 text-white border-white/30 hover:bg-white/30">
              Edit
            </Button>
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { icon: Calendar, label: 'Dates', value: `${formatDate(trip.startDate)}` },
          { icon: Clock, label: 'Duration', value: `${trip.days} days` },
          { icon: Users, label: 'Travelers', value: `${trip.travelers} people` },
          { icon: DollarSign, label: 'Budget', value: formatCurrency(trip.budget, trip.currency) },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <stat.icon className="w-4 h-4 text-blue-500" />
              <span className="text-xs text-slate-400">{stat.label}</span>
            </div>
            <p className="font-bold text-slate-800 text-sm">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 rounded-2xl mb-6 w-fit">
        {(['itinerary', 'overview', 'budget'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={cn('px-5 py-2 rounded-xl text-sm font-medium transition-all capitalize', tab === activeTab ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
            {tab}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'itinerary' && (
          <motion.div key="itinerary" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Day selector */}
              <div className="lg:col-span-1">
                <h3 className="font-semibold text-slate-700 text-sm mb-3">Select Day</h3>
                <div className="space-y-2">
                  {trip.itinerary.map(day => (
                    <motion.button
                      key={day.day}
                      whileHover={{ x: 4 }}
                      onClick={() => setActiveDay(day.day)}
                      className={cn(
                        'w-full text-left p-4 rounded-2xl border transition-all',
                        activeDay === day.day
                          ? 'bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-200'
                          : 'bg-white border-slate-100 text-slate-700 hover:border-blue-200 shadow-sm'
                      )}
                    >
                      <div className="font-bold text-sm">Day {day.day}</div>
                      <div className={cn('text-xs mt-0.5', activeDay === day.day ? 'text-blue-100' : 'text-slate-400')}>{day.date}</div>
                      <div className={cn('text-xs', activeDay === day.day ? 'text-blue-100' : 'text-slate-500')}>{day.city}</div>
                      <div className={cn('text-xs mt-1', activeDay === day.day ? 'text-blue-100' : 'text-slate-400')}>{day.items.length} activities</div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="lg:col-span-3">
                {currentDay ? (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="font-bold text-slate-800 text-xl">Day {currentDay.day} — {currentDay.date}</h3>
                        <p className="text-slate-500 text-sm flex items-center gap-1.5 mt-0.5">
                          <MapPin className="w-3.5 h-3.5" />{currentDay.city}
                        </p>
                      </div>
                      <Button variant="ghost" size="sm" icon={<Plus className="w-4 h-4" />}>Add Activity</Button>
                    </div>

                    {/* Legend */}
                    <div className="flex flex-wrap gap-3 mb-6">
                      {Object.entries(categoryDots).map(([cat, color]) => (
                        <div key={cat} className="flex items-center gap-1.5">
                          <div className={cn('w-2.5 h-2.5 rounded-full', color)} />
                          <span className="text-xs text-slate-500 capitalize">{cat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="relative">
                      {enrichedItems.map((item, i) => (
                        <ItineraryItemCard
                          key={item.id}
                          item={item}
                          isLast={i === enrichedItems.length - 1}
                          onToggle={toggleItem}
                        />
                      ))}
                    </div>

                    {enrichedItems.length === 0 && (
                      <div className="text-center py-16">
                        <div className="text-4xl mb-3">📅</div>
                        <p className="text-slate-500">No activities planned for this day yet.</p>
                        <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} className="mt-4">Add Activity</Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="text-4xl mb-3">🗓️</div>
                    <p className="text-slate-500">Select a day from the sidebar</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'overview' && (
          <motion.div key="overview" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-md">
                <h3 className="font-bold text-slate-800 mb-4">Trip Summary</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Destination', value: `${trip.destination}, ${trip.country}` },
                    { label: 'Travel Style', value: trip.tags.join(', ') },
                    { label: 'Travelers', value: `${trip.travelers} person${trip.travelers !== 1 ? 's' : ''}` },
                    { label: 'Duration', value: `${trip.days} nights` },
                  ].map(row => (
                    <div key={row.label} className="flex justify-between py-2 border-b border-slate-50 last:border-0">
                      <span className="text-sm text-slate-500">{row.label}</span>
                      <span className="text-sm font-medium text-slate-700">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-md">
                <h3 className="font-bold text-slate-800 mb-4">Notes</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{trip.notes || 'No notes added yet.'}</p>
                <Button variant="ghost" size="sm" icon={<Pencil className="w-3.5 h-3.5" />} className="mt-4">Add Note</Button>
              </div>
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100 shadow-md md:col-span-2">
                <h3 className="font-bold text-slate-800 mb-4">Itinerary Overview</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {trip.itinerary.map(day => (
                    <div key={day.day} onClick={() => { setActiveDay(day.day); setActiveTab('itinerary'); }}
                      className="p-3 rounded-xl bg-white border border-blue-100 cursor-pointer hover:border-blue-300 transition-colors">
                      <div className="font-bold text-blue-600 text-sm">Day {day.day}</div>
                      <div className="text-xs text-slate-500">{day.date}</div>
                      <div className="text-xs text-slate-400 mt-1">{day.items.length} activities</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'budget' && (
          <motion.div key="budget" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Budget progress */}
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-md">
                <h3 className="font-bold text-slate-800 mb-6">Budget Tracker</h3>
                <div className="flex items-end gap-2 mb-3">
                  <span className="text-4xl font-black text-slate-900">{formatCurrency(trip.spent, trip.currency)}</span>
                  <span className="text-slate-400 mb-1 text-sm">/ {formatCurrency(trip.budget, trip.currency)}</span>
                </div>
                <div className="h-4 bg-slate-100 rounded-full overflow-hidden mb-2">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${budgetPct}%` }} transition={{ duration: 1, delay: 0.3 }}
                    className={cn('h-full rounded-full', budgetPct >= 90 ? 'bg-red-400' : budgetPct >= 70 ? 'bg-amber-400' : 'bg-gradient-to-r from-blue-500 to-violet-500')} />
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>{budgetPct}% used</span>
                  <span>{formatCurrency(trip.budget - trip.spent, trip.currency)} remaining</span>
                </div>
              </div>

              {/* Expense breakdown */}
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-md">
                <h3 className="font-bold text-slate-800 mb-4">Expense Breakdown</h3>
                <div className="space-y-3">
                  {[
                    { category: '🏨 Accommodation', amount: 760, percent: 36 },
                    { category: '✈️ Transport', amount: 450, percent: 21 },
                    { category: '🍽️ Food', amount: 380, percent: 18 },
                    { category: '🎯 Activities', amount: 340, percent: 16 },
                    { category: '🛍️ Shopping', amount: 170, percent: 8 },
                  ].map(exp => (
                    <div key={exp.category}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-slate-600">{exp.category}</span>
                        <span className="font-medium text-slate-700">${exp.amount}</span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${exp.percent}%` }} transition={{ duration: 0.8, delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Edit Trip Details" size="md">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1.5 block">Trip Title</label>
            <input defaultValue={trip.title} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1.5 block">Start Date</label>
              <input type="date" defaultValue={trip.startDate} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1.5 block">End Date</label>
              <input type="date" defaultValue={trip.endDate} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1.5 block">Budget ({trip.currency})</label>
            <input type="number" defaultValue={trip.budget} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-1.5 block">Notes</label>
            <textarea rows={3} defaultValue={trip.notes} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 resize-none" />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" fullWidth onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="primary" fullWidth onClick={() => setModalOpen(false)}>Save Changes</Button>
          </div>
        </div>
      </Modal>
    </AppShell>
  );
}
