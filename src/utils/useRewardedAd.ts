import { useCallback } from 'react';

/**
 * Hook no-op mientras los anuncios están retirados del build.
 */
export const useRewardedAd = () => {
  const showRewardedAd = useCallback(
    (_onReward: () => void, onClose?: () => void) => {
      if (onClose) {
        onClose();
      }
    },
    [],
  );

  return { showRewardedAd, loaded: false };
};
