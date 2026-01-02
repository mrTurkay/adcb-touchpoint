'use client';

/**
 * Re-export config hooks from context for convenience
 */

export {
  useConfigContext,
  useConfigReady,
  ConfigProvider,
} from '@/contexts/ConfigContext';

export type { ConfigContextValue } from '@/types/config.types';
