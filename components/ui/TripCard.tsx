'use client';
import { motion } from 'framer-motion';
import { Calendar, Users, ArrowRight } from 'lucide-react';
import { Trip } from '@/types';
import { cn, formatDate, getStatusColor, getBudgetPercent, formatCurrency } from '@/lib/utils';
import Link from 'next/link';

interface TripCardProps {
  trip: Trip;
  compact?: boolean;
}

export function TripCard({ trip, compact }: TripCardProps) {
  const budgetPct = getBudgetPercent(trip.spent, trip.budget);

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'group rounded-2xl overflow-hidden bg-white dark:bg-slate-800',
        'border border-slate-100 dark:border-slate-700/50',
        'shadow-md hover:shadow-xl dark:shadow-slate-900/50 transition-shadow duration-300'
      )}
    >
      {/* Cover image */}
      <div className="relative h-44 overflow-hidden">
        <motion.img
          src={trip.coverImage}
          alt={trip.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute inset-0 img-overlay-bottom" />

        {/* Status badge */}
        <div className="absolute top-3 left-3">
          <span className={cn('px-3 py-1 rounded-full text-xs font-semibold capitalize', getStatusColor(trip.status))}>
            {trip.status}
          </span>
        </div>

        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="text-white font-bold text-lg">{trip.title}</h3>
          <p className="text-white/75 text-sm">{trip.destination}, {trip.country}</p>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-4">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(trip.startDate)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            <span>{trip.travelers} {trip.travelers === 1 ? 'traveler' : 'travelers'}</span>
          </div>
        </div>

        {/* Budget progress */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-500 dark:text-slate-400">Budget</span>
            <span className="font-medium text-slate-700 dark:text-slate-200">
              {formatCurrency(trip.spent, trip.currency)} / {formatCurrency(trip.budget, trip.currency)}
            </span>
          </div>
          <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${budgetPct}%` }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={cn(
                'h-full rounded-full',
                budgetPct >= 90 ? 'bg-red-400' :
                budgetPct >= 70 ? 'bg-amber-400' : 'bg-blue-500'
              )}
            />
          </div>
        </div>

        {/* Tags + CTA */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {trip.tags.slice(0, 2).map(tag => (
              <span key={tag} className="px-2 py-0.5 rounded-full text-xs bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                {tag}
              </span>
            ))}
          </div>
          <Link href={`/trip/${trip.id}`}>
            <motion.button
              whileHover={{ x: 3 }}
              className="flex items-center gap-1 text-blue-500 hover:text-blue-600 text-sm font-medium"
            >
              View <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
