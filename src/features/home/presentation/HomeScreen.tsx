import React from 'react';
import { View, Text, StyleSheet, Animated, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Play } from 'lucide-react-native';
import { RootStackParamList } from '../../../app/navigation/AppNavigator';
import { ButtonBig } from '../../../ui/components/ButtonBig';
import { COLORS, GRADIENTS } from '../../../ui/theme/colors';
import { FONTS } from '../../../ui/theme/typography';
import { HomeHeader } from './components/HomeHeader';
import { CategoryCard } from './components/CategoryCard';
import { QuickSettingsBar } from './components/QuickSettingsBar';
import { SettingsModal } from './components/SettingsModal';
import { CATEGORIES } from './homeConstants';
import { useHomeScreen } from './hooks/useHomeScreen';
import { usePulseAnimation } from './hooks/usePulseAnimation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen = ({ navigation }: Props) => {
  const insets = useSafeAreaInsets();
  const pulseAnim = usePulseAnimation();
  const {
    totalPoints,
    selectedCategory,
    setSelectedCategory,
    difficulty,
    setDifficulty,
    exerciseCount,
    setExerciseCount,
    isSettingsVisible,
    setIsSettingsVisible,
    difficultyLabel,
    handleStartGame,
  } = useHomeScreen();

  return (
    <View style={styles.container}>
      <HomeHeader
        totalPoints={totalPoints}
        topInset={insets.top}
        onOpenWorksheet={() => navigation.navigate('Worksheet')}
        onOpenProgress={() => navigation.navigate('Progress')}
        onOpenSettings={() => setIsSettingsVisible(true)}
      />

      <View style={styles.quickSettingsWrapper}>
        <QuickSettingsBar
          difficultyLabel={difficultyLabel}
          exerciseCount={exerciseCount}
          onPressSettings={() => setIsSettingsVisible(true)}
        />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Actividades</Text>
          <Text style={styles.sectionHint}>
            {CATEGORIES.length} modos disponibles
          </Text>
        </View>

        <View style={styles.categoriesGrid}>
          {CATEGORIES.map(cat => (
            <CategoryCard
              key={cat.id}
              category={cat}
              isSelected={selectedCategory === cat.id}
              onSelect={() => setSelectedCategory(cat.id)}
            />
          ))}
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, 16) + 8 },
        ]}>
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <ButtonBig
            title="¡EMPEZAR AHORA!"
            icon={<Play size={20} color={COLORS.card} fill={COLORS.card} />}
            onPress={() => handleStartGame(() => navigation.navigate('Game'))}
            gradientColors={GRADIENTS.ctaMint}
          />
        </Animated.View>
      </View>

      <SettingsModal
        visible={isSettingsVisible}
        difficulty={difficulty}
        exerciseCount={exerciseCount}
        onDifficultyChange={setDifficulty}
        onExerciseCountChange={setExerciseCount}
        onClose={() => setIsSettingsVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  quickSettingsWrapper: {
    paddingHorizontal: 20,
    marginTop: -22,
    marginBottom: 8,
    zIndex: 2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  sectionHint: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});
