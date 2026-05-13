'use client';
import { motion } from 'framer-motion';
import { Star, Heart, TrendingUp, Clock, DollarSign } from 'lucide-react';
import { Destination } from '@/types';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface DestinationCardProps {
  destination: Destination;
  onClick?: () => void;
  featured?: boolean;
}

export function DestinationCard({ destination, onClick, featured }: DestinationCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'group relative rounded-2xl overflow-hidden cursor-pointer',
        'bg-white dark:bg-slate-800 shadow-md hover:shadow-xl dark:shadow-slate-900/50',
        'border border-slate-100 dark:border-slate-700/50',
        'transition-shadow duration-300',
        featured ? 'col-span-2 row-span-2' : ''
      )}
      onClick={onClick}
    >
      {/* Image */}
      <div className={cn('relative overflow-hidden', featured ? 'h-72' : 'h-48')}>
        <motion.img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute inset-0 img-overlay-bottom" />

        {/* Trending badge */}
        {destination.trending && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-500 text-white text-xs font-semibold shadow-lg">
            <TrendingUp className="w-3 h-3" />
            Trending
          </div>
        )}

        {/* Like button */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={e => { e.stopPropagation(); setLiked(!liked); }}
          className="absolute top-3 right-3 p-2 rounded-full glass text-white hover:bg-white/30 transition-colors"
        >
          <Heart className={cn('w-4 h-4', liked ? 'fill-red-500 text-red-500' : '')} />
        </motion.button>

        {/* Bottom info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-semibold text-lg leading-tight">{destination.name}</h3>
          <p className="text-white/80 text-sm">{destination.country}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{destination.rating}</span>
            <span className="text-xs text-slate-400">({(destination.reviews / 1000).toFixed(1)}k)</span>
          </div>
          <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
            <DollarSign className="w-3.5 h-3.5" />
            <span className="text-sm font-medium">~{destination.avgCost}/day</span>
          </div>
        </div>

        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-3 line-clamp-2">
          {destination.description}
        </p>

        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-3.5 h-3.5 text-teal-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400">Best: {destination.bestTime}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {destination.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
