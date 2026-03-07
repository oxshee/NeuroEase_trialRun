
import { Sparkles, FileText, Volume2, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Select } from '../components/ui/select';
export type SimplifyLevel = '1' | '2' | '3';
export type ProcessingAction = 'simplify' | 'summarize' | 'speak';
interface ActionButtonsProps {
  onAction: (action: ProcessingAction) => void;
  simplifyLevel: SimplifyLevel;
  onSimplifyLevelChange: (level: SimplifyLevel) => void;
  isProcessing: boolean;
  disabled: boolean;
  currentAction: ProcessingAction | null;
}
export function ActionButtons({
  onAction,
  simplifyLevel,
  onSimplifyLevelChange,
  isProcessing,
  disabled,
  currentAction,
}: ActionButtonsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2">
        <Button
          onClick={() => onAction('simplify')}
          disabled={disabled || isProcessing}
          className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/20"
        >
          {isProcessing && currentAction === 'simplify' ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4 mr-2" />
          )}
          Simplify
        </Button>
        <Select
  value={simplifyLevel}
  onChange={(e) =>
    onSimplifyLevelChange(e.target.value as SimplifyLevel)
  }
>
  <option value="1">Level 1</option>
  <option value="2">Level 2</option>
  <option value="3">Level 3</option>
</Select>
      </div>

      <Button
        onClick={() => onAction('summarize')}
        disabled={disabled || isProcessing}
        variant="secondary"
        className="shadow-md"
      >
        {isProcessing && currentAction === 'summarize' ? (
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
        ) : (
          <FileText className="w-4 h-4 mr-2" />
        )}
        Summarize
      </Button>

      <Button
        onClick={() => onAction('speak')}
        disabled={disabled || isProcessing}
        variant="outline"
        className="border-2"
      >
        {isProcessing && currentAction === 'speak' ? (
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
        ) : (
          <Volume2 className="w-4 h-4 mr-2" />
        )}
        Read Aloud
      </Button>
    </div>
  );
}