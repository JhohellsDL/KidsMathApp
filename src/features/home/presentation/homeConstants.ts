import {
  Plus,
  Minus,
  Scale,
  ArrowLeftRight,
  Puzzle,
  Search,
} from 'lucide-react-native';
import { ExerciseCategory } from '../../../domain/models/Exercise';
import { DifficultyLevel } from '../../../domain/models/Progress';
import { COLORS } from '../../../ui/theme/colors';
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
    label: '3 Cifras / Columna (100-999)',
    description: '3 Cifras / Modo Vertical (100 a 999)',
    minNumber: 100,
    maxNumber: 999,
  },
};

export const CATEGORIES: CategoryConfig[] = [
  {
    id: 'suma',
    title: 'Sumas',
    subtitle: 'Aprende a sumar números',
    badge: '1 + 2 = 3',
    icon: Plus,
    color: COLORS.primary,
  },
  {
    id: 'resta',
    title: 'Restas',
    subtitle: 'Practica restas sin negativos',
    badge: '5 − 2 = 3',
    icon: Minus,
    color: '#E11D48',
  },
  {
    id: 'comparacion',
    title: 'Mayor, menor o igual',
    subtitle: 'Compara números con >, < o =',
    badge: '7 > 4',
    icon: Scale,
    color: '#7C3AED',
  },
  {
    id: 'anterior_posterior',
    title: 'Anterior y posterior',
    subtitle: 'Encuentra el número antes o después',
    badge: '__ , 7 , __',
    icon: ArrowLeftRight,
    color: '#059669',
  },
  {
    id: 'suma_incompleta',
    title: 'Sumas incompletas',
    subtitle: 'Encuentra el sumando que falta',
    badge: '3 + __ = 8',
    icon: Puzzle,
    color: COLORS.warning,
  },
  {
    id: 'resta_incompleta',
    title: 'Restas incompletas',
    subtitle: 'Completa el número que falta',
    badge: '9 − __ = 4',
    icon: Search,
    color: '#4F46E5',
  },
];

export const getDifficultyLabel = (difficulty: DifficultyLevel): string => {
  return DIFFICULTY_CONFIG[difficulty]?.label ?? DIFFICULTY_CONFIG.easy.label;
};
