
import { X, RotateCcw, Type, AlignJustify, Space, Eye } from 'lucide-react';
import { Button as AccessibilityButton } from '../components/ui/button';
import { Slider } from '../components/ui/slider';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import type { AccessibilitySettings } from '../hooks/useAccessibility';

interface AccessibilityPanelProps {
  settings: AccessibilitySettings;
  onUpdateSetting: <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => void;
  onReset: () => void;
  onClose: () => void;
  isOpen: boolean;
}
export function AccessibilityPanel({
  settings,
  onUpdateSetting,
  onReset,
  onClose,
  isOpen,
}: AccessibilityPanelProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card border-l border-border shadow-2xl z-50 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Accessibility Settings</h2>
            <AccessibilityButton variant="ghost" size="icon" onClick={onClose} className="rounded-full">
              <X className="w-5 h-5" />
            </AccessibilityButton>
          </div>

          <div className="space-y-8">
            {/* Font Size */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Type className="w-4 h-4 text-primary" />
                <span>Font Size</span>
                <span className="ml-auto text-muted-foreground">{settings.fontSize}px</span>
              </div>
              <Slider
                value={settings.fontSize}
                onChange={(value: number) => onUpdateSetting('fontSize', value)}
                min={14}
                max={32}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Small</span>
                <span>Large</span>
              </div>
            </div>

            {/* Line Spacing */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <AlignJustify className="w-4 h-4 text-primary" />
                <span>Line Spacing</span>
                <span className="ml-auto text-muted-foreground">{settings.lineSpacing.toFixed(1)}</span>
              </div>
              <Slider
                value={settings.lineSpacing}
                onChange={(value: number) => onUpdateSetting('lineSpacing', value)}
                min={1.4}
                max={2.4}
                step={0.1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Compact</span>
                <span>Spacious</span>
              </div>
            </div>

            {/* Letter Spacing */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Space className="w-4 h-4 text-primary" />
                <span>Letter Spacing</span>
                <span className="ml-auto text-muted-foreground">{(settings.letterSpacing * 100).toFixed(0)}%</span>
              </div>
              <Slider
                value={settings.letterSpacing}
                onChange={(value: number) => onUpdateSetting('letterSpacing', value)}
                min={0}
                max={0.1}
                step={0.01}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Normal</span>
                <span>Wide</span>
              </div>
            </div>

            {/* Dyslexia Font */}
            <div className="flex items-center justify-between py-3 border-t border-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">Aa</span>
                </div>
                <div>
                  <Label htmlFor="dyslexia-font" className="text-sm font-medium">Dyslexia-Friendly Font</Label>
                  <p className="text-xs text-muted-foreground">OpenDyslexic typeface</p>
                </div>
              </div>
              <Switch
                id="dyslexia-font"
                checked={settings.dyslexiaFont}
                onChange={(checked) => onUpdateSetting('dyslexiaFont', checked)}
              />
            </div>

            {/* Focus Mode */}
            <div className="flex items-center justify-between py-3 border-t border-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Eye className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <Label htmlFor="focus-mode" className="text-sm font-medium">Focus Mode</Label>
                  <p className="text-xs text-muted-foreground">Distraction-free reading</p>
                </div>
              </div>
              <Switch
                id="focus-mode"
                checked={settings.focusMode}
                onChange={(checked) => onUpdateSetting('focusMode', checked)}
              />
            </div>

            {/* Reset Button */}
            <AccessibilityButton 
              variant="outline" 
              className="w-full mt-4" 
              onClick={onReset}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </AccessibilityButton>
          </div>
        </div>
      </div>
    </>
  );
}