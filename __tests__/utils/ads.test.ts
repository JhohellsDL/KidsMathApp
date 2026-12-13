import {
  AdConfig,
  getBannerId,
  getRewardedId,
  childSafeAdOptions,
  initializeAds,
} from '../../src/utils/ads';

describe('Ad Utilities & Configuration (Ads Disabled)', () => {
  it('keeps banner and rewarded flags disabled', () => {
    expect(AdConfig.SHOW_BANNER).toBe(false);
    expect(AdConfig.SHOW_REWARDED).toBe(false);
  });

  it('returns empty ad unit IDs while ads are removed', () => {
    expect(getBannerId()).toBe('');
    expect(getRewardedId()).toBe('');
  });

  it('keeps child-safe non-personalized options defined', () => {
    expect(childSafeAdOptions.requestNonPersonalizedAdsOnly).toBe(true);
    expect(childSafeAdOptions.keywords).toContain('education');
  });

  it('resolves initializeAds as a safe no-op', async () => {
    await expect(initializeAds()).resolves.toBeUndefined();
  });
});
