import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'planning': return 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400';
    case 'upcoming': return 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400';
    case 'ongoing': return 'text-teal-600 bg-teal-50 dark:bg-teal-900/20 dark:text-teal-400';
    case 'completed': return 'text-slate-600 bg-slate-100 dark:bg-slate-700 dark:text-slate-300';
    default: return 'text-slate-600 bg-slate-100';
  }
}

export function getCategoryIcon(category: string): string {
  switch (category) {
    case 'transport': return '✈️';
    case 'accommodation': return '🏨';
    case 'activity': return '🎯';
    case 'food': return '🍽️';
    case 'culture': return '🏛️';
    default: return '📍';
  }
}

export function getBudgetPercent(spent: number, budget: number): number {
  return Math.min(Math.round((spent / budget) * 100), 100);
}
