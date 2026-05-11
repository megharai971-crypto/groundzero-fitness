import {
  Dumbbell,
  Flame,
  HeartPulse,
  Layers,
  Shield,
  Sparkles,
  Target,
  Users,
  Zap,
} from 'lucide-react'

export const services = [
  {
    id: 'strength',
    title: 'Strength Training',
    icon: Dumbbell,
    description:
      'Progressive overload, compound lifts, and structured programming built to pack on lean muscle and raw power.',
    benefits: [
      'Customised split routines',
      'Form coaching on every rep',
      'Strength benchmarks tracked weekly',
    ],
  },
  {
    id: 'powerlifting',
    title: 'Powerlifting',
    icon: Shield,
    description:
      'Squat, bench, deadlift — competition-ready technique with smart periodisation for PRs without burnout.',
    benefits: [
      'Meet-prep blocks available',
      'Accessory work for weak links',
      'Video analysis on heavy sets',
    ],
  },
  {
    id: 'functional',
    title: 'Functional Training',
    icon: Layers,
    description:
      'Move better in real life — carries, crawls, sleds, and core integration for athletic, resilient bodies.',
    benefits: [
      'Joint-friendly progressions',
      'Athletic balance & coordination',
      'Energy for everyday Assam heat',
    ],
  },
  {
    id: 'crossfit',
    title: 'CrossFit-Style Conditioning',
    icon: Zap,
    description:
      'High-intensity metcons, barbell cycling, and gymnastics skills scaled to your level — loud music, zero excuses.',
    benefits: [
      'Daily WOD-style sessions',
      'Scaling for beginners to beasts',
      'Community that pushes you',
    ],
  },
  {
    id: 'fat-loss',
    title: 'Fat Loss Programs',
    icon: Flame,
    description:
      'Sustainable fat loss with smart training density, accountability, and habits that survive busy schedules.',
    benefits: [
      'Body composition tracking',
      'Non-restrictive habit coaching',
      'Metabolic conditioning blocks',
    ],
  },
  {
    id: 'pt',
    title: 'Personal Training',
    icon: Users,
    description:
      '1-on-1 attention from certified coaches — every session is yours: goals, injuries, and lifestyle in mind.',
    benefits: [
      'Flexible time slots',
      'Nutrition check-ins',
      'Rapid technique upgrades',
    ],
  },
  {
    id: 'cardio',
    title: 'Cardio Conditioning',
    icon: HeartPulse,
    description:
      'Rowers, bikes, ski ergs, and smart intervals to build an engine that never quits — without boring treadmill marathons.',
    benefits: [
      'Low-impact options',
      'Heart-rate guided zones',
      'Hybrid strength + cardio plans',
    ],
  },
  {
    id: 'beginner',
    title: 'Beginner Fitness',
    icon: Sparkles,
    description:
      'New to the gym? We meet you where you are — fundamentals, confidence, and a roadmap you can actually follow.',
    benefits: [
      'Foundations onboarding',
      'Technique-first curriculum',
      'Supportive tribe atmosphere',
    ],
  },
  {
    id: 'nutrition',
    title: 'Nutrition Guidance',
    icon: Target,
    description:
      'Fuel transformation with practical Assam-friendly meal ideas, protein targets, and recovery strategies.',
    benefits: [
      'Simple macro frameworks',
      'Hydration & recovery tips',
      'Accountability touchpoints',
    ],
  },
]

export const homeServiceIds = ['strength', 'functional', 'fat-loss', 'pt']
