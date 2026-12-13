/**
 * Configuración de anuncios temporalmente desactivada.
 *
 * El SDK `react-native-google-mobile-ads` fue retirado del proyecto para publicar
 * una versión libre de anuncios y cumplir con la Política de Familias de Google Play.
 */
export const AdConfig = {
  SHOW_BANNER: false,
  SHOW_REWARDED: false,
  android: {
    banner: '',
    rewarded: '',
  },
  ios: {
    banner: '',
    rewarded: '',
  },
};

export const initializeAds = async (): Promise<void> => {
  // Sin SDK de anuncios activo en esta versión.
};

export const getBannerId = (): string => '';

export const getRewardedId = (): string => '';

export const childSafeAdOptions = {
  requestNonPersonalizedAdsOnly: true,
  keywords: ['education', 'kids', 'math', 'learning', 'children'],
};
