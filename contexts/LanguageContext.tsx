import { createContext, useContext, useCallback, useMemo, ReactNode } from "react";
import { useDevice } from "@/contexts/DeviceContext";
import { translations, t as tHelper } from "@/constants/translations";

interface LanguageContextValue {
  language: string;
  t: (key: string) => string;
  setLanguage: (lang: string) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { settings, updateSettings } = useDevice();
  const language = settings.language || "en";

  const t = useCallback(
    (key: string): string => {
      return tHelper(key, language);
    },
    [language]
  );

  const setLanguage = useCallback(
    (lang: string) => {
      updateSettings({ language: lang });
    },
    [updateSettings]
  );

  const value = useMemo(
    () => ({ language, t, setLanguage }),
    [language, t, setLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useTranslation must be used within LanguageProvider");
  }
  return ctx;
}
