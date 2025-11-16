"use client";

import { Button } from "@/components/ui/button";
import { LanguageContext } from "@/components/providers";
import { useContext } from "react";

export function LanguageToggle() {
  const { language, setLanguage } = useContext(LanguageContext);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'fr' : 'en');
  };

  return (
    <Button variant="outline" size="icon" onClick={toggleLanguage}>
        <span className="font-bold text-sm">{language.toUpperCase()}</span>
        <span className="sr-only">Toggle language</span>
    </Button>
  );
}
