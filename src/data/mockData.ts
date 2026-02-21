import type { 
  NavItem, 
  Stat, 
  Service, 
  Program, 
  Testimonial, 
  Coach, 
  PricingPlan, 
  BlogPost, 
  FAQ,
  WorkoutSession,
  UserStats,
  ChartData
} from '@/types';

export const navItems: NavItem[] = [
  { label: 'Accueil', href: '/' },
  { label: 'À propos', href: '/about' },
  { label: 'Programmes', href: '/programs' },
  { label: 'Tarifs', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const heroStats: Stat[] = [
  { value: '15', label: 'Années d\'excellence', suffix: '+' },
  { value: '50', label: 'Coachs certifiés', suffix: 'K+' },
  { value: '100', label: 'Transformations', suffix: 'K+' },
  { value: '98', label: 'Satisfaction client', suffix: '%' },
];

export const services: Service[] = [
  {
    id: '1',
    title: 'Coaching Personnel',
    description: 'Un accompagnement sur mesure avec un coach dédié pour atteindre vos objectifs plus rapidement.',
    icon: 'User',
    features: ['Évaluation initiale', 'Programme personnalisé', 'Suivi nutritionnel', 'Support 24/7'],
  },
  {
    id: '2',
    title: 'Cours Collectifs',
    description: 'Rejoignez nos sessions de groupe dynamiques et motivantes pour tous les niveaux.',
    icon: 'Users',
    features: ['HIIT Training', 'Yoga & Stretching', 'Cross Training', 'Boxe Fitness'],
  },
  {
    id: '3',
    title: 'Musculation',
    description: 'Accès illimité à notre espace musculation équipé des machines les plus récentes.',
    icon: 'Dumbbell',
    features: ['Équipement premium', 'Zone libre', 'Machines guidées', 'Spotter disponible'],
  },
  {
    id: '4',
    title: 'Nutrition',
    description: 'Des plans nutritionnels élaborés par nos diététiciens pour optimiser vos résultats.',
    icon: 'Apple',
    features: ['Plan personnalisé', 'Recettes healthy', 'Suivi hebdo', 'Ajustements'],
  },
];

export const programs: Program[] = [
  {
    id: '1',
    title: 'Muscle Building Pro',
    category: 'Musculation',
    description: 'Programme complet de prise de masse musculaire avec des techniques avancées de hypertrophie.',
    duration: '12 semaines',
    intensity: 'Avancé',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop',
    features: ['4-6 séances/semaine', 'Progressive overload', 'Nutrition incluse', 'Supplémentation'],
    price: 149,
  },
  {
    id: '2',
    title: 'Fat Burner Extreme',
    category: 'Perte de poids',
    description: 'Programme intensif de combustion des graisses alliant cardio et renforcement musculaire.',
    duration: '8 semaines',
    intensity: 'Intermédiaire',
    image: 'https://images.unsplash.com/photo-1546483875-ad9014c88eba?q=80&w=1200&auto=format&fit=crop',
    features: ['HIIT quotidien', 'Déficit calorique', 'Métabolism boost', 'Résultats garantis'],
    price: 99,
  },
  {
    id: '3',
    title: 'CrossFit Elite',
    category: 'Cross Training',
    description: 'Entraînement fonctionnel de haute intensité pour développer force, endurance et agilité.',
    duration: '16 semaines',
    intensity: 'Elite',
    image: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=1200&auto=format&fit=crop',
    features: ['WOD variés', 'Olympic lifts', 'Gymnastique', 'Conditioning'],
    price: 199,
  },
  {
    id: '4',
    title: 'Body Sculpt',
    category: 'Tonification',
    description: 'Programme de modelage corporel pour un physique athlétique et harmonieux.',
    duration: '10 semaines',
    intensity: 'Débutant',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop',
    features: ['Full body workouts', 'Core strengthening', 'Flexibilité', 'Posture'],
    price: 79,
  },
  {
    id: '5',
    title: 'Powerlifting',
    category: 'Force',
    description: 'Préparation spécifique pour les compétitions de powerlifting et force maximale.',
    duration: '20 semaines',
    intensity: 'Elite',
    image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?q=80&w=1200&auto=format&fit=crop',
    features: ['Big 3 focus', 'Périodisation', 'Technique pure', 'Compétition prep'],
    price: 249,
  },
  {
    id: '6',
    title: 'Yoga Strength',
    category: 'Bien-être',
    description: 'Fusion unique de yoga et renforcement pour équilibre corps-esprit.',
    duration: '6 semaines',
    intensity: 'Débutant',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop',
    features: ['Vinyasa flow', 'Mobilité', 'Méditation', 'Récupération'],
    price: 59,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Alexandre Martin',
    role: 'Entrepreneur, 32 ans',
    content: 'IRON ELITE a complètement transformé ma vie. J\'ai perdu 20kg en 6 mois et gagné une confiance en moi que je n\'avais jamais connue. Les coachs sont exceptionnels.',
    avatar: '/images/testimonials/alexandre.jpg',
    rating: 5,
    transformation: {
      before: '/images/transformations/alex-before.jpg',
      after: '/images/transformations/alex-after.jpg',
    },
  },
  {
    id: '2',
    name: 'Sophie Dubois',
    role: 'Avocate, 28 ans',
    content: 'Enfin une salle qui comprend les professionnels occupés ! Les programmes sont efficaces, l\'ambiance est motivante et les résultats sont au rendez-vous.',
    avatar: '/images/testimonials/sophie.jpg',
    rating: 5,
  },
  {
    id: '3',
    name: 'Marc Leroy',
    role: 'Développeur, 35 ans',
    content: 'Je pensais ne plus jamais pouvoir me remettre en forme. Grâce à IRON ELITE, j\'ai retrouvé une condition physique que je n\'avais pas depuis mes 20 ans.',
    avatar: '/images/testimonials/marc.jpg',
    rating: 5,
    transformation: {
      before: '/images/transformations/marc-before.jpg',
      after: '/images/transformations/marc-after.jpg',
    },
  },
  {
    id: '4',
    name: 'Emma Bernard',
    role: 'Marketing Manager, 29 ans',
    content: 'Le meilleur investissement que j\'ai fait pour ma santé. L\'accompagnement est personnalisé et les coachs sont toujours là pour vous pousser au meilleur.',
    avatar: '/images/testimonials/emma.jpg',
    rating: 5,
  },
];

export const coaches: Coach[] = [
  {
    id: '1',
    name: 'Thomas Anderson',
    role: 'Head Coach & Fondateur',
    bio: 'Ancien athlète olympique avec 15 ans d\'expérience en coaching de haut niveau. Spécialiste en préparation physique et nutrition sportive.',
    image: '/images/coaches/thomas.jpg',
    specialties: ['Musculation', 'Nutrition', 'Préparation physique'],
    social: {
      instagram: '@thomas.anderson',
      linkedin: 'thomas-anderson',
    },
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Coach CrossFit & HIIT',
    bio: 'Championne régionale CrossFit avec une passion pour l\'entraînement de haute intensité. Elle vous poussera au-delà de vos limites.',
    image: '/images/coaches/sarah.jpg',
    specialties: ['CrossFit', 'HIIT', 'Conditioning'],
    social: {
      instagram: '@sarah.chen',
      twitter: '@sarahchen',
    },
  },
  {
    id: '3',
    name: 'David Kim',
    role: 'Coach Force & Powerlifting',
    bio: 'Recordman national de squat avec 10 ans d\'expérience en powerlifting. Expert en technique et programmation de force.',
    image: '/images/coaches/david.jpg',
    specialties: ['Powerlifting', 'Force', 'Technique'],
    social: {
      instagram: '@david.kim',
      linkedin: 'david-kim',
    },
  },
  {
    id: '4',
    name: 'Lisa Martinez',
    role: 'Coach Yoga & Mobilité',
    bio: 'Instructrice certifiée en yoga et spécialiste en mobilité fonctionnelle. Elle apporte équilibre et flexibilité à votre entraînement.',
    image: '/images/coaches/lisa.jpg',
    specialties: ['Yoga', 'Mobilité', 'Récupération'],
    social: {
      instagram: '@lisa.martinez',
      twitter: '@lisamartinez',
    },
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: '1',
    name: 'Essential',
    description: 'Parfait pour débuter votre transformation',
    monthlyPrice: 49,
    yearlyPrice: 39,
    features: [
      'Accès salle 6h-23h',
      'Cours collectifs inclus',
      'Vestiaires premium',
      'Application mobile',
      '1 séance coaching/mois',
    ],
  },
  {
    id: '2',
    name: 'Premium',
    description: 'Notre formule la plus populaire',
    monthlyPrice: 89,
    yearlyPrice: 69,
    features: [
      'Tout inclus dans Essential',
      'Accès illimité 24/7',
      '4 séances coaching/mois',
      'Plan nutritionnel',
      'Accès sauna & spa',
      'Invitations mensuelles',
    ],
    highlighted: true,
    badge: 'Populaire',
  },
  {
    id: '3',
    name: 'Elite',
    description: 'L\'expérience IRON ELITE complète',
    monthlyPrice: 149,
    yearlyPrice: 119,
    features: [
      'Tout inclus dans Premium',
      'Coaching privé illimité',
      'Programme personnalisé',
      'Analyse corporelle mensuelle',
      'Service conciergerie',
      'Accès worldwide',
      'Événements exclusifs',
    ],
    badge: 'Premium',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Les 5 exercices fondamentaux pour construire une masse musculaire durable',
    excerpt: 'Découvrez les mouvements essentiels que tout pratiquant de musculation devrait maîtriser pour des résultats optimaux.',
    content: '...',
    category: 'Musculation',
    author: {
      name: 'Thomas Anderson',
      avatar: '/images/coaches/thomas.jpg',
    },
    publishedAt: '2024-01-15',
    readTime: '8 min',
    image: '/images/blog/mass-building.jpg',
    tags: ['Musculation', 'Exercices', 'Débutant'],
  },
  {
    id: '2',
    title: 'Nutrition post-workout : Que manger après l\'entraînement ?',
    excerpt: 'Optimisez votre récupération et maximisez vos gains avec les bons nutriments au bon moment.',
    content: '...',
    category: 'Nutrition',
    author: {
      name: 'Sarah Chen',
      avatar: '/images/coaches/sarah.jpg',
    },
    publishedAt: '2024-01-12',
    readTime: '6 min',
    image: '/images/blog/post-workout.jpg',
    tags: ['Nutrition', 'Récupération', 'Conseils'],
  },
  {
    id: '3',
    title: 'Comment rester motivé tout au long de l\'année',
    excerpt: 'Les stratégies des athlètes d\'élite pour maintenir une motivation constante et atteindre ses objectifs.',
    content: '...',
    category: 'Mindset',
    author: {
      name: 'David Kim',
      avatar: '/images/coaches/david.jpg',
    },
    publishedAt: '2024-01-10',
    readTime: '10 min',
    image: '/images/blog/motivation.jpg',
    tags: ['Mindset', 'Motivation', 'Objectifs'],
  },
  {
    id: '4',
    title: 'HIIT vs LISS : Quel cardio choisir pour brûler les graisses ?',
    excerpt: 'Analyse comparative des deux méthodes cardio pour optimiser votre perte de poids.',
    content: '...',
    category: 'Cardio',
    author: {
      name: 'Lisa Martinez',
      avatar: '/images/coaches/lisa.jpg',
    },
    publishedAt: '2024-01-08',
    readTime: '7 min',
    image: '/images/blog/hiit-liss.jpg',
    tags: ['Cardio', 'Perte de poids', 'HIIT'],
  },
  {
    id: '5',
    title: 'Le guide complet de la supplémentation pour débutants',
    excerpt: 'Tout ce que vous devez savoir sur les compléments alimentaires pour soutenir votre entraînement.',
    content: '...',
    category: 'Nutrition',
    author: {
      name: 'Thomas Anderson',
      avatar: '/images/coaches/thomas.jpg',
    },
    publishedAt: '2024-01-05',
    readTime: '12 min',
    image: '/images/blog/supplements.jpg',
    tags: ['Supplémentation', 'Nutrition', 'Guide'],
  },
  {
    id: '6',
    title: 'Mobilité : L\'élément oublié de votre entraînement',
    excerpt: 'Pourquoi et comment intégrer des exercices de mobilité pour des performances optimales.',
    content: '...',
    category: 'Bien-être',
    author: {
      name: 'Lisa Martinez',
      avatar: '/images/coaches/lisa.jpg',
    },
    publishedAt: '2024-01-03',
    readTime: '5 min',
    image: '/images/blog/mobility.jpg',
    tags: ['Mobilité', 'Récupération', 'Performance'],
  },
];

export const faqs: FAQ[] = [
  {
    question: 'Quels sont les horaires d\'ouverture ?',
    answer: 'Nos salles sont ouvertes 24h/24, 7j/7 pour les membres Premium et Elite. Les membres Essential ont accès de 6h à 23h. Notre équipe est présente sur site de 7h à 22h pour vous accompagner.',
  },
  {
    question: 'Puis-je essayer avant de m\'abonner ?',
    answer: 'Absolument ! Nous proposons une séance d\'essai gratuite de 7 jours pour découvrir nos installations et méthodes. Réservez votre essai directement sur notre site ou contactez-nous.',
  },
  {
    question: 'Comment fonctionne le coaching personnalisé ?',
    answer: 'Selon votre formule, vous bénéficiez d\'un nombre de séances avec un coach dédié. Celui-ci évalue votre niveau, définit vos objectifs et crée un programme sur mesure. Le suivi se fait en salle et via notre application.',
  },
  {
    question: 'Y a-t-il des engagements de durée ?',
    answer: 'Nos abonnements sont sans engagement pour la formule mensuelle. Les formules trimestrielles et annuelles offrent des tarifs préférentiels avec un engagement sur la période choisie.',
  },
  {
    question: 'Puis-je mettre mon abonnement en pause ?',
    answer: 'Oui, les membres Premium et Elite peuvent mettre leur abonnement en pause jusqu\'à 30 jours par an pour des raisons de voyage, maladie ou autres circonstances.',
  },
  {
    question: 'Quels modes de paiement acceptez-vous ?',
    answer: 'Nous acceptons les cartes bancaires (Visa, Mastercard, AMEX), les virements SEPA, et les paiements via Apple Pay et Google Pay. Les paiements sont sécurisés et mensualisés.',
  },
];

export const workoutSessions: WorkoutSession[] = [
  {
    id: '1',
    name: 'Upper Body Power',
    type: 'Musculation',
    duration: 60,
    exercises: 8,
    completed: true,
    scheduledFor: '2024-01-15',
  },
  {
    id: '2',
    name: 'HIIT Cardio Blast',
    type: 'Cardio',
    duration: 30,
    exercises: 6,
    completed: true,
    scheduledFor: '2024-01-16',
  },
  {
    id: '3',
    name: 'Leg Day Intense',
    type: 'Musculation',
    duration: 75,
    exercises: 10,
    completed: false,
    scheduledFor: '2024-01-17',
  },
  {
    id: '4',
    name: 'Core & Stability',
    type: 'Fitness',
    duration: 45,
    exercises: 12,
    completed: false,
    scheduledFor: '2024-01-18',
  },
  {
    id: '5',
    name: 'Full Body Circuit',
    type: 'Cross Training',
    duration: 50,
    exercises: 9,
    completed: false,
    scheduledFor: '2024-01-19',
  },
];

export const userStats: UserStats = {
  workoutsCompleted: 127,
  caloriesBurned: 45600,
  minutesTrained: 7620,
  currentStreak: 12,
  personalRecords: 8,
};

export const weeklyProgressData: ChartData[] = [
  { label: 'Lun', value: 65, date: '2024-01-15' },
  { label: 'Mar', value: 80, date: '2024-01-16' },
  { label: 'Mer', value: 45, date: '2024-01-17' },
  { label: 'Jeu', value: 90, date: '2024-01-18' },
  { label: 'Ven', value: 75, date: '2024-01-19' },
  { label: 'Sam', value: 100, date: '2024-01-20' },
  { label: 'Dim', value: 30, date: '2024-01-21' },
];

export const monthlyStatsData: ChartData[] = [
  { label: 'Sem 1', value: 320, date: '2024-01-01' },
  { label: 'Sem 2', value: 380, date: '2024-01-08' },
  { label: 'Sem 3', value: 450, date: '2024-01-15' },
  { label: 'Sem 4', value: 520, date: '2024-01-22' },
];

export const bodyCompositionData: ChartData[] = [
  { label: 'Masse grasse', value: 18 },
  { label: 'Masse musculaire', value: 42 },
  { label: 'Eau', value: 55 },
  { label: 'Autres', value: 15 },
];
