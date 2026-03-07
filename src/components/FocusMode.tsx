
import { X, Volume2, Square } from 'lucide-react';
import { Button } from '../components/ui/button';
interface FocusModeProps {
  text: string;
  readingStyles: React.CSSProperties;
  onClose: () => void;
  isSpeaking: boolean;
  onToggleSpeech: () => void;
}
export function FocusMode({ text, readingStyles, onClose, isSpeaking, onToggleSpeech }: FocusModeProps) {
  return (
    <div className="focus-mode p-6 sm:p-12">
      {/* Floating controls */}
      <div className="fixed top-4 right-4 flex items-center gap-2 z-10">
        <Button
          variant="secondary"
          size="sm"
          onClick={onToggleSpeech}
          className="rounded-full shadow-lg"
        >
          {isSpeaking ? (
            <>
              <Square className="w-4 h-4 mr-2" />
              Stop
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 mr-2" />
              Read Aloud
            </>
          )}
        </Button>
        <Button
          variant="secondary"
          size="icon"
          onClick={onClose}
          className="rounded-full shadow-lg"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Reading content */}
      <div className="max-w-2xl mx-auto pt-16">
        <div 
          className="reading-text prose prose-slate dark:prose-invert max-w-none"
          style={{
            ...readingStyles,
            fontSize: `${parseInt(String(readingStyles.fontSize)) + 4}px`,
            lineHeight: Number(readingStyles.lineHeight) + 0.2,
          }}
        >
          {text.split('\n').map((paragraph, i) => (
            <p key={i} className="mb-6 last:mb-0">{paragraph || '\u00A0'}</p>
          ))}
        </div>
      </div>

      {/* Reading progress indicator */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border shadow-lg">
        Focus Mode • Press ESC to exit
      </div>
    </div>
  );
}