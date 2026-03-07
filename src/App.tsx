import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { AccessibilityPanel } from './components/AccessibilityPanel';
import  TextInput  from './components/TextInput';
import { ActionButtons, type SimplifyLevel, type ProcessingAction } from './components/ActionButtons';
import { ReadabilityScore } from './components/ReadabilityScore';
import { OutputDisplay, type OutputTab } from './components/OutputDisplay';
import { FocusMode } from './components/FocusMode';
import { SpeechControls } from './components/SpeechControls';
import { useTheme } from './hooks/useTheme';
import { useAccessibility } from './hooks/useAccessibility';
import { useSpeech } from './hooks/useSpeech';
export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const { settings, updateSetting, resetSettings, getReadingStyles } = useAccessibility();
  const speech = useSpeech();

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  
  const [simplifiedText, setSimplifiedText] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [simplifyLevel, setSimplifyLevel] = useState<SimplifyLevel>('2');
  const [activeTab, setActiveTab] = useState<OutputTab>('original');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentAction, setCurrentAction] = useState<ProcessingAction | null>(null);
  const [originalScore, setOriginalScore] = useState<number | null>(null);
  const [processedScore, setProcessedScore] = useState<number | null>(null);
  const [showSpeechControls, setShowSpeechControls] = useState(false);
  const [focusModeActive, setFocusModeActive] = useState(false);

  // Handle escape key for focus mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && focusModeActive) {
        setFocusModeActive(false);
        updateSetting('focusMode', false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusModeActive, updateSetting]);

  // Sync focus mode state with settings
  useEffect(() => {
    if (settings.focusMode && inputText) {
      setFocusModeActive(true);
    } else if (!settings.focusMode) {
      setFocusModeActive(false);
    }
  }, [settings.focusMode, inputText]);

  const handleAction = async (action: ProcessingAction) => {
  setIsProcessing(true);
  setCurrentAction(action);

  try {
    if (action === "speak") {
  const textToRead = getCurrentText();

  if (!textToRead) return;

  setShowSpeechControls(true);
  speech.speak(textToRead);

  setIsProcessing(false);
  return;
}
    if (action === "simplify") {
      const response = await fetch("http://localhost:5000/simplify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();

      setSimplifiedText(data.simplifiedText);
      setActiveTab("simplified");
      setOriginalScore(inputText.length / 20);
      setProcessedScore(data.simplifiedText.length / 20);
      
    
    }

    if (action === "summarize") {
      const response = await fetch("http://localhost:5000/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();

      setSummaryText(data.summary);
      setActiveTab("summary");
    }
  } catch (error) {
    console.error("Error:", error);
  }

  setIsProcessing(false);
};

  const handleEnterFocusMode = () => {
    setFocusModeActive(true);
    updateSetting('focusMode', true);
  };

  const handleExitFocusMode = () => {
    setFocusModeActive(false);
    updateSetting('focusMode', false);
  };

  const getCurrentText = () => {
    if (activeTab === 'simplified' && simplifiedText) return simplifiedText;
    if (activeTab === 'summary' && summaryText) return summaryText;
    return inputText;
  };

  if (focusModeActive && inputText) {
    return (
      <FocusMode
        text={getCurrentText()}
        readingStyles={getReadingStyles()}
        onClose={handleExitFocusMode}
        isSpeaking={speech.isPlaying}
        onToggleSpeech={() => {
          if (speech.isPlaying) {
            speech.stop();
          } else {
            speech.speak(getCurrentText());
          }
        }}
      />
    );
  }
  

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSettings={() => setSettingsOpen(true)}
        focusMode={false}
      />

      <main className="w-full max-w-4xl mx-auto px-6 py-12 space-y-10">
        <div className="bg-card border rounded-2xl shadow-xl p-10 space-y-12">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
            Read with Clarity
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Simplify complex text, reduce cognitive load, and focus on what matters. 
            Built for ADHD and accessibility.
          </p>
        </div>

        <div className="space-y-10">
          <TextInput
            value={inputText}
            onChange={setInputText}
            disabled={isProcessing}
          />

          <div className="flex justify-center">
            <ActionButtons
              onAction={handleAction}
              simplifyLevel={simplifyLevel}
              onSimplifyLevelChange={setSimplifyLevel}
              isProcessing={isProcessing}
              disabled={!inputText}
              currentAction={currentAction}
            />
          </div>

          <ReadabilityScore
            originalScore={originalScore}
            processedScore={processedScore}
            isLoading={isProcessing && currentAction === 'simplify'}
          />

          <OutputDisplay
            originalText={inputText}
            simplifiedText={simplifiedText}
            summaryText={summaryText}
            readingStyles={getReadingStyles()}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onEnterFocusMode={handleEnterFocusMode}
          />
        </div>
      </main>

      <AccessibilityPanel
        settings={settings}
        onUpdateSetting={updateSetting}
        onReset={resetSettings}
        onClose={() => setSettingsOpen(false)}
        isOpen={settingsOpen}
      />

      {showSpeechControls && (
        <SpeechControls
          isPlaying={speech.isPlaying}
          isPaused={speech.isPaused}
          speed={speech.speed}
          onPlay={() => speech.speak(getCurrentText())}
          onPause={speech.pause}
          onResume={speech.resume}
          onStop={speech.stop}
          onSpeedChange={speech.changeSpeed}
          onClose={() => {
            speech.stop();
            setShowSpeechControls(false);
          }}
        />
      )}

      <footer className="text-center py-8 text-xs text-muted-foreground">
        ClearMind • Making reading accessible for everyone
      </footer>
    </div>
  );
}
