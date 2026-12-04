import { createContext, useContext, useState } from "react";
import type { Dispatch, ReactNode, SetStateAction } from "react";

interface LanguageContextValue {
  language: string;
  setLanguage: Dispatch<SetStateAction<string>>;
  isLanguageSelected: boolean;
  chooseLanguage: (selectedLanguage: string) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguage] = useState("en");
  const [isLanguageSelected, setIsLanguageSelected] = useState(false);

  const chooseLanguage = (selectedLanguage: string) => {
    setLanguage(selectedLanguage);
    setIsLanguageSelected(true);
  };

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, isLanguageSelected, chooseLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
};
