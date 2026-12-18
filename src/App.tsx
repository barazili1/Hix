import React, { useState, useEffect } from 'react';
import { Globe, ArrowLeft } from 'lucide-react';
import SplashScreen from './components/SplashScreen';
import PlatformSelection from './components/PlatformSelection';
import { AppleGame } from './components/AppleGame';
import SettingsView from './components/SettingsView';
import GameSelection from './components/GameSelection';
import CrashGame from './components/CrashGame';
import ParticleBackground from './components/ParticleBackground';
import FloatingSupportButton from './components/FloatingSupportButton';
import { ViewState, Platform, AccessKey, SelectedGame } from './types';
import { translations, Language } from './utils/translations';
import { audioManager } from './utils/audioManager';
import { getPlatform } from './utils/platforms';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('splash');
  const [lang, setLang] = useState<Language>('ar');
  const [userId, setUserId] = useState<string>('');
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('paripulse');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [accessKeyData, setAccessKeyData] = useState<AccessKey | null>(null);

  const rawT = translations[lang];
  
  const processTranslations = (obj: any): any => {
    const platformName = getPlatform(selectedPlatform).name;
    const newT: any = {};
    for (const key in obj) {
      if (typeof obj[key] === 'string') {
        newT[key] = obj[key].replace(/1xBet|Linebet|WINWIN|GOOBET/gi, platformName);
      } else {
        newT[key] = obj[key];
      }
    }
    return newT;
  };

  const t = processTranslations(rawT);
  const isArabic = lang === 'ar';

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', '#3b82f6');
    root.style.setProperty('--primary-color-rgb', '59, 130, 246');
    root.style.setProperty('--primary-glow', 'rgba(59, 130, 246, 0.55)');
  }, [selectedPlatform]);

  useEffect(() => {
    const initAudio = () => {
        audioManager.resume();
        document.removeEventListener('click', initAudio);
    };
    document.addEventListener('click', initAudio);
    return () => document.removeEventListener('click', initAudio);
  }, []);

  const handleSplashComplete = () => {
    setView('platform_selection');
  };

  const handlePlatformSelect = (p: Platform) => {
    setSelectedPlatform(p);
    setView('settings');
  };

  const handleConditionsSubmit = (id: string) => {
    setUserId(id);
    setAccessKeyData({ key: id, expiresAt: Date.now() + 86400000 });
    setView('game_selection');
  };

  const handleSelectGame = (game: SelectedGame) => {
    audioManager.playClick();
    if (game === 'apple') {
      setView('apple_game');
    } else {
      setView('crash_game');
    }
  };

  const handleBack = () => {
    audioManager.playClick();
    if (view === 'apple_game' || view === 'crash_game' || view === 'info') {
      setView('game_selection');
    } else if (view === 'game_selection') {
      setView('settings');
    } else if (view === 'settings') {
      setView('platform_selection');
    }
  };
  
  const toggleLanguage = (l: Language) => {
      audioManager.playClick();
      setLang(l);
      setIsLangMenuOpen(false);
  };

  const renderContent = () => {
    switch (view) {
      case 'platform_selection':
        return <PlatformSelection onSelect={handlePlatformSelect} t={t} />;

      case 'settings':
        return (
          <SettingsView 
            onComplete={handleConditionsSubmit} 
            onBack={handleBack}
            lang={lang} 
            t={t} 
            platform={selectedPlatform} 
          />
        );

      case 'game_selection':
        return (
          <GameSelection 
            onSelectGame={handleSelectGame}
            onBack={handleBack}
            userId={userId}
            platform={selectedPlatform}
            t={t}
          />
        );

      case 'crash_game':
        return (
          <CrashGame 
            onBack={handleBack}
            userId={userId}
            platform={selectedPlatform}
            t={t}
          />
        );

      case 'apple_game':
      case 'info':
      default:
        return (
          <AppleGame 
            onBack={handleBack} 
            accessKeyData={accessKeyData} 
            language={lang} 
            onLanguageChange={toggleLanguage} 
            platform={selectedPlatform} 
            userId={userId}
          />

        );
    }
  };

  return (
    <div dir={isArabic ? 'rtl' : 'ltr'} className={isArabic ? 'font-arabic' : 'font-sans'}>
      <ParticleBackground />
      {view === 'splash' && <SplashScreen onComplete={handleSplashComplete} language={lang} />}
      
      <div 
        className={`fixed inset-0 bg-transparent text-white flex flex-col transition-opacity duration-1000 ${view === 'splash' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <main className="flex-1 overflow-y-auto custom-scrollbar relative z-10">
            <div 
              className="absolute inset-0 opacity-[0.07] pointer-events-none" 
              style={{ 
                  backgroundImage: 'linear-gradient(var(--primary-color) 1px, transparent 1px), linear-gradient(90deg, var(--primary-color) 1px, transparent 1px)', 
                  backgroundSize: '40px 40px'
              }} 
            />
            <div className="min-h-full w-full max-w-lg mx-auto relative z-10">
                {renderContent()}
            </div>
        </main>
      </div>
      {view !== 'splash' && <FloatingSupportButton />}
    </div>
  );
};

export default App;