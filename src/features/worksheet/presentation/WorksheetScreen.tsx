import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  FileDown,
  Share2,
  AlertCircle,
  Check,
} from 'lucide-react-native';
import { RootStackParamList } from '../../../app/navigation/AppNavigator';
import { GradientBox } from '../../../ui/components/GradientBox';
import { ButtonBig } from '../../../ui/components/ButtonBig';
import { COLORS, GRADIENTS, SHADOWS } from '../../../ui/theme/colors';
import { FONTS } from '../../../ui/theme/typography';
import {
  CATEGORIES,
  DIFFICULTY_CONFIG,
  DIFFICULTY_LEVELS,
} from '../../home/presentation/homeConstants';
import {
  WORKSHEET_COUNT_OPTIONS,
  useWorksheetScreen,
} from './hooks/useWorksheetScreen';
import { WorksheetPreviewCard } from './components/WorksheetPreviewCard';
import { WorksheetFullPreviewModal } from './components/WorksheetFullPreviewModal';

type Props = NativeStackScreenProps<RootStackParamList, 'Worksheet'>;

const BACK_HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

export const WorksheetScreen = ({ navigation }: Props) => {
  const insets = useSafeAreaInsets();
  const {
    selectedCategories,
    toggleCategory,
    difficulty,
    setDifficulty,
    count,
    setCount,
    includeAnswerKey,
    setIncludeAnswerKey,
    studentName,
    setStudentName,
    isGenerating,
    isPreviewModalVisible,
    setIsPreviewModalVisible,
    errorMessage,
    clearError,
    worksheetData,
    printableItems,
    refreshPreview,
    handleGenerateAndShare,
  } = useWorksheetScreen();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <GradientBox
        colors={GRADIENTS.hero}
        style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity
          style={styles.glassButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}
          hitSlop={BACK_HIT_SLOP}
          accessibilityRole="button"
          accessibilityLabel="Volver">
          <ArrowLeft size={20} color={COLORS.card} strokeWidth={2.5} />
        </TouchableOpacity>

        <View style={styles.titleRow}>
          <FileDown size={19} color={COLORS.card} strokeWidth={2.4} />
          <Text style={styles.headerTitle}>Fichas en PDF</Text>
        </View>

        <View style={styles.headerPlaceholder} />
      </GradientBox>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {/* Selección múltiple de actividades */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Actividades a incluir</Text>
            <Text style={styles.sectionHint}>
              {selectedCategories.length} seleccionada
              {selectedCategories.length === 1 ? '' : 's'}
            </Text>
          </View>
          <View style={styles.categoriesWrap}>
            {CATEGORIES.map(cat => {
              const isSelected = selectedCategories.includes(cat.id);
              const Icon = cat.icon;

              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.catChip,
                    isSelected && {
                      backgroundColor: cat.color,
                      borderColor: cat.color,
                    },
                  ]}
                  onPress={() => toggleCategory(cat.id)}
                  activeOpacity={0.85}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isSelected }}
                  accessibilityLabel={cat.title}>
                  <Icon
                    size={15}
                    color={isSelected ? COLORS.card : cat.color}
                    strokeWidth={2.5}
                  />
                  <Text
                    style={[
                      styles.catChipText,
                      isSelected && styles.catChipTextActive,
                    ]}>
                    {cat.title}
                  </Text>
                  {isSelected && (
                    <Check size={13} color={COLORS.card} strokeWidth={3} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Nivel de dificultad */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rango de números</Text>
          <View style={styles.optionsRow}>
            {DIFFICULTY_LEVELS.map(diff => {
              const isActive = difficulty === diff;
              const config = DIFFICULTY_CONFIG[diff];

              return (
                <TouchableOpacity
                  key={diff}
                  style={[styles.chip, isActive && styles.chipActive]}
                  onPress={() => setDifficulty(diff)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isActive }}>
                  <Text
                    style={[
                      styles.chipText,
                      isActive && styles.chipTextActive,
                    ]}>
                    {config.shortLabel}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Cantidad de ejercicios */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cantidad de ejercicios</Text>
          <View style={styles.optionsRow}>
            {WORKSHEET_COUNT_OPTIONS.map(option => {
              const isActive = count === option;

              return (
                <TouchableOpacity
                  key={option}
                  style={[styles.chip, isActive && styles.chipActive]}
                  onPress={() => setCount(option)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isActive }}>
                  <Text
                    style={[
                      styles.chipText,
                      isActive && styles.chipTextActive,
                    ]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Nombre del niño y Solucionario */}
        <View style={styles.cardBlock}>
          <Text style={styles.inputLabel}>
            Nombre del estudiante (opcional)
          </Text>
          <TextInput
            style={styles.input}
            value={studentName}
            onChangeText={setStudentName}
            placeholder="Ej. Sofía, Mateo..."
            placeholderTextColor={COLORS.textMuted}
            maxLength={32}
            returnKeyType="done"
          />

          <View style={styles.switchRow}>
            <View style={styles.switchTextCol}>
              <Text style={styles.switchTitle}>Incluir hoja de respuestas</Text>
              <Text style={styles.switchSubtitle}>
                Agrega una página final con el solucionario
              </Text>
            </View>
            <Switch
              value={includeAnswerKey}
              onValueChange={setIncludeAnswerKey}
              trackColor={{ false: COLORS.borderDark, true: COLORS.primary }}
              thumbColor={COLORS.card}
            />
          </View>
        </View>

        {/* Vista previa */}
        <WorksheetPreviewCard
          data={worksheetData}
          items={printableItems}
          onRefresh={refreshPreview}
          onExpand={() => setIsPreviewModalVisible(true)}
        />

        {errorMessage && (
          <TouchableOpacity
            style={styles.errorBanner}
            onPress={clearError}
            activeOpacity={0.85}>
            <AlertCircle size={18} color={COLORS.danger} strokeWidth={2.4} />
            <Text style={styles.errorText}>{errorMessage}</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, 16) + 8 },
        ]}>
        <ButtonBig
          title={
            isGenerating ? 'Generando PDF...' : 'Generar y compartir PDF'
          }
          icon={
            isGenerating ? (
              <ActivityIndicator size="small" color={COLORS.card} />
            ) : (
              <Share2 size={20} color={COLORS.card} strokeWidth={2.4} />
            )
          }
          onPress={handleGenerateAndShare}
          gradientColors={GRADIENTS.ctaMint}
        />
      </View>

      <WorksheetFullPreviewModal
        visible={isPreviewModalVisible}
        data={worksheetData}
        items={printableItems}
        isGenerating={isGenerating}
        onRefresh={refreshPreview}
        onShare={handleGenerateAndShare}
        onClose={() => setIsPreviewModalVisible(false)}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  glassButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: FONTS.bold,
    color: COLORS.card,
    letterSpacing: -0.3,
  },
  headerPlaceholder: {
    width: 40,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
    gap: 18,
  },
  section: {
    gap: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 15,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  sectionHint: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
  },
  categoriesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.card,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  catChipText: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.text,
  },
  catChipTextActive: {
    color: COLORS.card,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primaryDark,
  },
  chipText: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.textSubtle,
  },
  chipTextActive: {
    color: COLORS.card,
    fontFamily: FONTS.bold,
  },
  cardBlock: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 14,
    ...SHADOWS.card,
  },
  inputLabel: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.textSecondary,
    marginBottom: -6,
  },
  input: {
    backgroundColor: COLORS.background,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  switchTextCol: {
    flex: 1,
  },
  switchTitle: {
    fontSize: 14,
    fontFamily: FONTS.semiBold,
    color: COLORS.text,
  },
  switchSubtitle: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.dangerLight,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.dangerBorder,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    fontFamily: FONTS.medium,
    color: COLORS.danger,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});
