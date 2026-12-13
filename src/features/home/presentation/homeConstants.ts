import {
  Plus,
  Minus,
  X,
  Divide,
  Scale,
  ArrowLeftRight,
  Puzzle,
  Search,
} from 'lucide-react-native';
import { ExerciseCategory } from '../../../domain/models/Exercise';
import { DifficultyLevel } from '../../../domain/models/Progress';
import type { CategoryItem } from './components/CategoryCard';

export interface CategoryConfig extends CategoryItem {
  id: ExerciseCategory;
}

export interface DifficultyConfig {
  shortLabel: string;
  label: string;
  description: string;
  minNumber: number;
  maxNumber: number;
}

export const DIFFICULTY_LEVELS: readonly DifficultyLevel[] = [
  'easy',
  'medium',
  'hard',
  'expert',
];

export const EXERCISE_COUNT_OPTIONS: readonly number[] = [5, 10, 20];

export const DIFFICULTY_CONFIG: Record<DifficultyLevel, DifficultyConfig> = {
  easy: {
    shortLabel: '1-10',
    label: 'Fácil (1-10)',
    description: 'Fácil (1 a 10)',
    minNumber: 1,
    maxNumber: 10,
  },
  medium: {
    shortLabel: '1-20',
    label: 'Medio (1-20)',
    description: 'Medio (1 a 20)',
    minNumber: 1,
    maxNumber: 20,
  },
  hard: {
    shortLabel: '1-50',
    label: 'Avanzado (1-50)',
    description: 'Avanzado (1 a 50)',
    minNumber: 1,
    maxNumber: 50,
  },
  expert: {
    shortLabel: '3 Cifras',
    label: '3 Cifras (100-999)',
    description: '3 Cifras / Modo Vertical (100 a 999)',
    minNumber: 100,
    maxNumber: 999,
  },
};

export const CATEGORIES: CategoryConfig[] = [
  {
    id: 'suma',
    title: 'Sumas',
    subtitle: 'Suma números jugando',
    badge: '1 + 2',
    icon: Plus,
    color: '#38BDF8',
    gradient: ['#60A5FA', '#2563EB'],
  },
  {
    id: 'resta',
    title: 'Restas',
    subtitle: 'Restas sin negativos',
    badge: '5 − 2',
    icon: Minus,
    color: '#F43F5E',
    gradient: ['#FB7185', '#E11D48'],
  },
  {
    id: 'multiplicacion',
    title: 'Multiplicar',
    subtitle: 'Practica las tablas',
    badge: '3 × 4',
    icon: X,
    color: '#0284C7',
    gradient: ['#22D3EE', '#0284C7'],
  },
  {
    id: 'division',
    title: 'Dividir',
    subtitle: 'Divisiones exactas',
    badge: '8 ÷ 2',
    icon: Divide,
    color: '#0D9488',
    gradient: ['#2DD4BF', '#0D9488'],
  },
  {
    id: 'comparacion',
    title: 'Comparar',
    subtitle: 'Mayor, menor o igual',
    badge: '7 > 4',
    icon: Scale,
    color: '#8B5CF6',
    gradient: ['#A78BFA', '#7C3AED'],
  },
  {
    id: 'anterior_posterior',
    title: 'Antes y después',
    subtitle: 'Número vecino',
    badge: '_, 7, _',
    icon: ArrowLeftRight,
    color: '#10B981',
    gradient: ['#34D399', '#059669'],
  },
  {
    id: 'suma_incompleta',
    title: 'Sumas puzzle',
    subtitle: 'Encuentra el que falta',
    badge: '3 + _',
    icon: Puzzle,
    color: '#F59E0B',
    gradient: ['#FBBF24', '#EA580C'],
  },
  {
    id: 'resta_incompleta',
    title: 'Restas puzzle',
    subtitle: 'Completa la resta',
    badge: '9 − _',
    icon: Search,
    color: '#6366F1',
    gradient: ['#818CF8', '#4F46E5'],
  },
];

export const getDifficultyLabel = (difficulty: DifficultyLevel): string => {
  return DIFFICULTY_CONFIG[difficulty]?.label ?? DIFFICULTY_CONFIG.easy.label;
};
