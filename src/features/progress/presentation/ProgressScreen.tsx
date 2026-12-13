import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../../app/navigation/AppNavigator';
import { COLORS } from '../../../ui/theme/colors';
import { ProgressHeader } from './components/ProgressHeader';
import { ProgressTabBar } from './components/ProgressTabBar';
import { MetricsOverview } from './components/MetricsOverview';
import { SessionCard } from './components/SessionCard';
import { EmptyProgress } from './components/EmptyProgress';
import { ClearHistoryModal } from './components/ClearHistoryModal';
import { useProgressScreen } from './hooks/useProgressScreen';

type Props = NativeStackScreenProps<RootStackParamList, 'Progress'>;

export const ProgressScreen = ({ navigation }: Props) => {
  const insets = useSafeAreaInsets();
  const {
    sessions,
    summary,
    activeTab,
    setActiveTab,
    isClearModalVisible,
    setIsClearModalVisible,
    handleConfirmClear,
  } = useProgressScreen();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <ProgressHeader
        topInset={insets.top}
        onBack={() => navigation.goBack()}
        onClear={() => setIsClearModalVisible(true)}
        hasSessions={sessions.length > 0}
      />

      <ProgressTabBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        sessionsCount={sessions.length}
      />

      {activeTab === 'summary' ? (
        <MetricsOverview summary={summary} />
      ) : (
        <FlatList
          data={sessions}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <SessionCard session={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyProgress
              onStartPractice={() => navigation.navigate('Home')}
            />
          }
        />
      )}

      <ClearHistoryModal
        visible={isClearModalVisible}
        onConfirm={handleConfirmClear}
        onCancel={() => setIsClearModalVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
});
