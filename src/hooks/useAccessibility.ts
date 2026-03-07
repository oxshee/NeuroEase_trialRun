import { useState, useEffect } from "react";
export interface AccessibilitySettings {
  fontSize: number;
  lineSpacing: number;
  letterSpacing: number;
  dyslexiaFont: boolean;
  focusMode: boolean;
}
const defaultSettings: AccessibilitySettings = {
  fontSize: 18,
  lineSpacing: 1.8,
  letterSpacing: 0.02,
  dyslexiaFont: false,
  focusMode: false,
};
export function useAccessibility() {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('clearmind-accessibility');
      if (stored) {
        try {
          return { ...defaultSettings, ...JSON.parse(stored) };
        } catch {
          return defaultSettings;
        }
      }
    }
    return defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('clearmind-accessibility', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (settings.dyslexiaFont) {
      document.body.classList.add('dyslexia-font');
    } else {
      document.body.classList.remove('dyslexia-font');
    }
  }, [settings.dyslexiaFont]);

  const updateSetting = <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const resetSettings = () => setSettings(defaultSettings);

  const getReadingStyles = () => ({
    fontSize: `${settings.fontSize}px`,
    lineHeight: settings.lineSpacing,
    letterSpacing: `${settings.letterSpacing}em`,
  });

  return {
    settings,
    updateSetting,
    resetSettings,
    getReadingStyles,
  };
}