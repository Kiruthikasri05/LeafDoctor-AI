import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'ta', name: 'Tamil (தமிழ்)' },
  { code: 'hi', name: 'Hindi (हिन्दी)' },
  { code: 'ml', name: 'Malayalam (മലയാളம்)' },
  { code: 'kn', name: 'Kannada (ಕನ್ನಡ)' },
  { code: 'te', name: 'Telugu (తెలుగు)' },
  { code: 'mr', name: 'Marathi (मराठी)' },
  { code: 'bn', name: 'Bengali (বাংলা)' },
  { code: 'gu', name: 'Gujarati (ગુજરાતી)' },
  { code: 'pa', name: 'Punjabi (ਪੰਜਾਬੀ)' },
  { code: 'or', name: 'Odia (ଓଡ଼ியா)' },
  { code: 'as', name: 'Assamese (অসমীয়া)' },
  { code: 'ur', name: 'Urdu (اردو)' },
  { code: 'sa', name: 'Sanskrit (संस्कृतम्)' },
  { code: 'kok', name: 'Konkani (कोंकणी)' },
  { code: 'mni', name: 'Manipuri (মণিপুরী)' },
  { code: 'ks', name: 'Kashmiri (کٲशुर)' },
  { code: 'ne', name: 'Nepali (नेपाली)' },
  { code: 'sd', name: 'Sindhi (سنڌي)' },
  { code: 'brx', name: 'Bodo (बड़ो)' },
  { code: 'sat', name: 'Santali (संताली)' },
  { code: 'doi', name: 'Dogri (डोगरी)' },
  { code: 'mai', name: 'Maithili (मैथिली)' }
];

export default function LanguageSelector() {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage = languages.find(l => l.code === i18n.language) || languages[0];

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-100 rounded-xl hover:border-natural-primary/30 transition-all shadow-sm group"
      >
        <Globe className="w-4 h-4 text-natural-accent group-hover:text-natural-primary transition-colors" />
        <span className="text-[11px] font-bold text-natural-dark uppercase tracking-wider hidden sm:block">
          {currentLanguage.name}
        </span>
        <ChevronDown className={`w-3 h-3 text-natural-light transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="absolute right-0 mt-2 w-56 max-h-[400px] overflow-y-auto bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50 scroller"
            >
              <div className="px-4 py-2 border-b border-gray-50 mb-1 sticky top-0 bg-white z-10">
                <p className="text-[9px] font-black text-natural-light uppercase tracking-[0.2em]">{t('nav.translate')}</p>
              </div>
              <div className="grid grid-cols-1 gap-0.5">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`w-full text-left px-4 py-2.5 text-xs font-semibold flex items-center justify-between transition-colors ${
                      i18n.language === lang.code
                        ? 'bg-natural-bg text-natural-primary'
                        : 'text-natural-dark hover:bg-gray-50'
                    }`}
                  >
                    <span>{lang.name}</span>
                    {i18n.language === lang.code && <Check className="w-3 h-3" />}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
