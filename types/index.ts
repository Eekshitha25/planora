export interface Destination {
  id: string;
  name: string;
  country: string;
  continent: string;
  image: string;
  rating: number;
  reviews: number;
  avgCost: number;
  currency: string;
  tags: string[];
  description: string;
  bestTime: string;
  weather: string;
  highlights: string[];
  trending?: boolean;
}

export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  description: string;
  category: 'transport' | 'accommodation' | 'activity' | 'food' | 'culture';
  duration: string;
  cost?: number;
  address?: string;
  tips?: string;
  completed?: boolean;
}

export interface ItineraryDay {
  day: number;
  date: string;
  city: string;
  items: ItineraryItem[];
}

export interface Trip {
  id: string;
  title: string;
  destination: string;
  country: string;
  coverImage: string;
  startDate: string;
  endDate: string;
  days: number;
  budget: number;
  spent: number;
  currency: string;
  status: 'planning' | 'upcoming' | 'ongoing' | 'completed';
  travelers: number;
  itinerary: ItineraryDay[];
  tags: string[];
  notes?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  location: string;
  joinDate: string;
  tripsCompleted: number;
  countriesVisited: number;
  totalMiles: number;
  badges: Badge[];
  preferences: TravelPreferences;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earned: boolean;
}

export interface TravelPreferences {
  style: string[];
  budget: 'budget' | 'mid-range' | 'luxury';
  accommodation: string[];
  interests: string[];
}

export interface OnboardingData {
  step: number;
  name: string;
  travelStyle: string[];
  budget: string;
  dreamDestinations: string[];
}
