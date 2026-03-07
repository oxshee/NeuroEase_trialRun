
import { Brain, Moon, Sun, Settings2 } from 'lucide-react';
import { Button } from '../components/ui/button';
interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSettings: () => void;
  focusMode: boolean;
}
export function Header({ theme, onToggleTheme, onOpenSettings, focusMode }: HeaderProps) {
  if (focusMode) return null;

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">NeuroEase</h1>
            <p className="text-xs text-muted-foreground -mt-0.5">Accessible Reading</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
             console.log("Theme toggled");
             onToggleTheme();
            }}
            className="rounded-full"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
             console.log("Settings clicked");
             onOpenSettings();
            }}
            className="rounded-full"
            aria-label="Open accessibility settings"
          >
            <Settings2 className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}