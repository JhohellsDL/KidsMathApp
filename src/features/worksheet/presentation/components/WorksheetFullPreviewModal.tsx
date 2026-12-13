import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { X, RefreshCw, Share2 } from 'lucide-react-native';
import { GradientBox } from '../../../../ui/components/GradientBox';
import { ButtonBig } from '../../../../ui/components/ButtonBig';
import { COLORS, GRADIENTS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';
import type {
  PrintableExercise,
  WorksheetData,
} from '../../domain/worksheetModels';
import { WorksheetSheetView } from './WorksheetSheetView';

interface WorksheetFullPreviewModalProps {
  visible: boolean;
  data: WorksheetData;
  items: PrintableExercise[];
  isGenerating: boolean;
  onRefresh: () => void;
  onShare: () => void;
  onClose: () => void;
}

const HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

export const WorksheetFullPreviewModal = ({
  visible,
  data,
  items,
  isGenerating,
  onRefresh,
  onShare,
  onClose,
}: WorksheetFullPreviewModalProps) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'worksheet' | 'answers'>(
    'worksheet',
  );

  useEffect(() => {
    if (!data.includeAnswerKey && activeTab === 'answers') {
      setActiveTab('worksheet');
    }
  }, [data.includeAnswerKey, activeTab]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}>
      <View style={styles.container}>
        <GradientBox
          colors={GRADIENTS.hero}
          style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <TouchableOpacity
            style={styles.glassBtn}
            onPress={onClose}
            activeOpacity={0.75}
            hitSlop={HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="Cerrar vista previa">
            <X size={20} color={COLORS.card} strokeWidth={2.5} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Hoja completa (A4)</Text>

          <TouchableOpacity
            style={styles.glassBtn}
            onPress={onRefresh}
            activeOpacity={0.75}
            hitSlop={HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="Mezclar ejercicios">
            <RefreshCw size={18} color={COLORS.card} strokeWidth={2.4} />
          </TouchableOpacity>
        </GradientBox>

        {data.includeAnswerKey && (
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[
                styles.tabBtn,
                activeTab === 'worksheet' && styles.tabBtnActive,
              ]}
              onPress={() => setActiveTab('worksheet')}>
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'worksheet' && styles.tabTextActive,
                ]}>
                Pág. 1 · Ficha ({items.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tabBtn,
                activeTab === 'answers' && styles.tabBtnActive,
              ]}
              onPress={() => setActiveTab('answers')}>
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'answers' && styles.tabTextActive,
                ]}>
                Pág. 2 · Solucionario
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <WorksheetSheetView data={data} items={items} mode={activeTab} />
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom, 16) + 8 },
          ]}>
          <ButtonBig
            title={isGenerating ? 'Generando PDF...' : 'Compartir este PDF'}
            icon={
              isGenerating ? (
                <ActivityIndicator size="small" color={COLORS.card} />
              ) : (
                <Share2 size={20} color={COLORS.card} strokeWidth={2.4} />
              )
            }
            onPress={onShare}
            gradientColors={GRADIENTS.ctaMint}
          />
        </View>
      </View>
    </Modal>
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
    paddingBottom: 18,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },
  glassBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: FONTS.bold,
    color: COLORS.card,
  },
  tabRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 20,
    paddingTop: 14,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  tabBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primaryDark,
  },
  tabText: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.textMuted,
  },
  tabTextActive: {
    color: COLORS.card,
    fontFamily: FONTS.bold,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});
