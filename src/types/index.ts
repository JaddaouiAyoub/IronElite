// IRON ELITE - TypeScript Types

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Program {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  intensity: 'Débutant' | 'Intermédiaire' | 'Avancé' | 'Elite';
  image: string;
  features: string[];
  price?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
  transformation?: {
    before: string;
    after: string;
  };
}

export interface Coach {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  specialties: string[];
  social: {
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  highlighted?: boolean;
  badge?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: {
    name: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface WorkoutSession {
  id: string;
  name: string;
  type: string;
  duration: number;
  exercises: number;
  completed: boolean;
  scheduledFor?: string;
}

export interface UserStats {
  workoutsCompleted: number;
  caloriesBurned: number;
  minutesTrained: number;
  currentStreak: number;
  personalRecords: number;
}

export interface ChartData {
  label: string;
  value: number;
  date?: string;
}
