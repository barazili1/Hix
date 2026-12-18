import { Platform } from '../types';

export interface PlatformConfig {
  id: Platform;
  name: string;
  mono: string;
  promo: string;
  downloadUrl: string;
  registerUrl: string;
  img: string;
  tagline: string;
  accuracy: string;
  latency: string;
}

export const PLATFORMS: Record<Platform, PlatformConfig> = {
  paripulse: {
    id: 'paripulse',
    name: 'PariPulse',
    mono: 'PP',
    promo: 'MR3',
    downloadUrl: 'https://pari-pulse.com/Btubi-app',
    registerUrl: 'https://pari-pulse.com/Btubi',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5-9rGS83NUkR9jyFxSiVuiUU71J74h8ha-Ouf9-kaug&s=10',
    tagline: 'دقة عالية · تغطية عالمية',
    accuracy: '٩٨٪',
    latency: '14ms',
  },
};

export const getPlatform = (p: Platform): PlatformConfig =>
  PLATFORMS[p] ?? PLATFORMS.paripulse;
