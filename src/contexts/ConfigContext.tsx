'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  ReactNode,
} from 'react';
import type {
  MasterConfig,
  LanguageConfig,
  ConfigContextValue,
} from '@/types/config.types';
import {
  loadMasterConfig,
  loadFullConfig,
  clearConfigCache,
} from '@/lib/config-loader';

// Default context value
const defaultContextValue: ConfigContextValue = {
  isLoading: true,
  error: null,
  masterConfig: null,
  config: null,
  language: 'en',
  setLanguage: () => {},
  refetch: async () => {},
};

// Create context
const ConfigContext = createContext<ConfigContextValue>(defaultContextValue);

// Provider props
interface ConfigProviderProps {
  children: ReactNode;
  initialLanguage?: 'en' | 'ar';
}

/**
 * ConfigProvider - Wraps the application and provides runtime config
 *
 * Usage:
 * ```tsx
 * <ConfigProvider initialLanguage="en">
 *   <App />
 * </ConfigProvider>
 * ```
 */
export function ConfigProvider({
  children,
  initialLanguage = 'en',
}: ConfigProviderProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [masterConfig, setMasterConfig] = useState<MasterConfig | null>(null);
  const [config, setConfig] = useState<LanguageConfig | null>(null);
  const [language, setLanguageState] = useState<'en' | 'ar'>(initialLanguage);

  // Load config for the current language
  const loadConfig = useCallback(
    async (lang: 'en' | 'ar') => {
      setIsLoading(true);
      setError(null);

      try {
        // Load master config first (only once)
        let master = masterConfig;
        if (!master) {
          master = await loadMasterConfig();
          setMasterConfig(master);
        }

        // Load language-specific config
        const langConfig = await loadFullConfig(lang);
        setConfig(langConfig);
      } catch (err) {
        // Silent fail - config is optional, app works with static data
        console.warn('Runtime config not available, using static data');
        setError(null);
      } finally {
        setIsLoading(false);
      }
    },
    [masterConfig]
  );

  // Initial load
  useEffect(() => {
    loadConfig(language);
  }, [language, loadConfig]);

  // Set language handler
  const setLanguage = useCallback(
    (lang: 'en' | 'ar') => {
      if (lang !== language) {
        setLanguageState(lang);
      }
    },
    [language]
  );

  // Refetch handler
  const refetch = useCallback(async () => {
    clearConfigCache();
    await loadConfig(language);
  }, [language, loadConfig]);

  // Memoized context value
  const value = useMemo<ConfigContextValue>(
    () => ({
      isLoading,
      error,
      masterConfig,
      config,
      language,
      setLanguage,
      refetch,
    }),
    [isLoading, error, masterConfig, config, language, setLanguage, refetch]
  );

  return (
    <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>
  );
}

/**
 * Hook to access the config context
 *
 * Usage:
 * ```tsx
 * const { config, isLoading, language } = useConfigContext();
 * ```
 */
export function useConfigContext(): ConfigContextValue {
  const context = useContext(ConfigContext);

  if (context === undefined) {
    throw new Error('useConfigContext must be used within a ConfigProvider');
  }

  return context;
}

/**
 * Hook to check if config is ready (loaded and no error)
 */
export function useConfigReady(): boolean {
  const { isLoading, error, config } = useConfigContext();
  return !isLoading && !error && config !== null;
}

export default ConfigContext;
