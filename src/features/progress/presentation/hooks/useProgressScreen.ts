import { useState, useMemo, useCallback } from 'react';
import { useProgressStore } from '../../../../state/progressStore';
import { calculateProgressSummary } from '../../../../domain/validators/progressCalculator';
import type { ProgressTab } from '../components/ProgressTabBar';

export const useProgressScreen = () => {
  const sessions = useProgressStore(state => state.sessions);
  const clearHistory = useProgressStore(state => state.clearHistory);

  const [activeTab, setActiveTab] = useState<ProgressTab>('summary');
  const [isClearModalVisible, setIsClearModalVisible] = useState(false);

  const summary = useMemo(
    () => calculateProgressSummary(sessions),
    [sessions],
  );

  const handleConfirmClear = useCallback(() => {
    setIsClearModalVisible(false);
    clearHistory();
  }, [clearHistory]);

  return {
    sessions,
    summary,
    activeTab,
    setActiveTab,
    isClearModalVisible,
    setIsClearModalVisible,
    handleConfirmClear,
  };
};
