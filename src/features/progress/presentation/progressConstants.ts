import {
  Plus,
  Minus,
  Scale,
  ArrowLeftRight,
  Puzzle,
  Search,
  X,
  Divide,
  FileText,
  type LucideIcon,
} from 'lucide-react-native';
import { ExerciseCategory } from '../../../domain/models/Exercise';
import { COLORS } from '../../../ui/theme/colors';

export interface CategoryMeta {
  title: string;
  icon: LucideIcon;
  color: string;
}

export const DEFAULT_CATEGORY_META: CategoryMeta = {
  title: 'Práctica',
  icon: FileText,
  color: COLORS.primary,
};

export const CATEGORY_META: Record<ExerciseCategory, CategoryMeta> = {
  suma: { title: 'Sumas', icon: Plus, color: COLORS.primary },
  resta: { title: 'Restas', icon: Minus, color: '#E11D48' },
  comparacion: {
    title: 'Mayor, menor o igual',
    icon: Scale,
    color: '#7C3AED',
  },
  anterior_posterior: {
    title: 'Anterior y posterior',
    icon: ArrowLeftRight,
    color: '#059669',
  },
  suma_incompleta: {
    title: 'Sumas incompletas',
    icon: Puzzle,
    color: COLORS.warning,
  },
  resta_incompleta: {
    title: 'Restas incompletas',
    icon: Search,
    color: '#4F46E5',
  },
  multiplicacion: { title: 'Multiplicación', icon: X, color: '#0284C7' },
  division: { title: 'División', icon: Divide, color: '#0D9488' },
};
