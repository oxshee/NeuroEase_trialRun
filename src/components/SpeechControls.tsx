
import { Play, Pause, Square, Volume2, Rewind, FastForward } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Slider } from '../components/ui/slider';
interface SpeechControlsProps {
  isPlaying: boolean;
  isPaused: boolean;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onSpeedChange: (speed: number) => void;
  onClose: () => void;
}

export function SpeechControls({
  isPlaying,
  isPaused,
  speed,
  onPlay,
  onPause,
  onResume,
  onStop,
  onSpeedChange,
  onClose,
}: SpeechControlsProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-50">
      <div className="bg-card border border-border rounded-2xl shadow-2xl p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Volume2 className="w-5 h-5 text-primary" />
          </div>

          <div className="flex items-center gap-2">
            {!isPlaying ? (
              <Button
                size="icon"
                variant="ghost"
                onClick={onPlay}
                className="rounded-full"
              >
                <Play className="w-5 h-5" />
              </Button>
            ) : isPaused ? (
              <Button
                size="icon"
                variant="ghost"
                onClick={onResume}
                className="rounded-full"
              >
                <Play className="w-5 h-5" />
              </Button>
            ) : (
              <Button
                size="icon"
                variant="ghost"
                onClick={onPause}
                className="rounded-full"
              >
                <Pause className="w-5 h-5" />
              </Button>
            )}

            <Button
              size="icon"
              variant="ghost"
              onClick={onStop}
              disabled={!isPlaying}
              className="rounded-full"
            >
              <Square className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex-1 flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onSpeedChange(Math.max(0.5, speed - 0.25))}
              className="rounded-full w-8 h-8"
            >
              <Rewind className="w-3.5 h-3.5" />
            </Button>
            
            <div className="flex-1">
              <Slider
                value={speed}
                onChange = {onSpeedChange}
                min={0.5}
                max={2}
                step={0.25}
                className="w-full"
              />
            </div>
            
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onSpeedChange(Math.min(2, speed + 0.25))}
              className="rounded-full w-8 h-8"
            >
              <FastForward className="w-3.5 h-3.5" />
            </Button>
            
            <span className="text-xs font-mono text-muted-foreground w-12 text-right">
              {speed.toFixed(2)}x
            </span>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-xs"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}