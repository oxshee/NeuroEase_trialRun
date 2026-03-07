import React from "react";
import { useState } from 'react';
import { Copy, Check, FileText, Sparkles, List, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
export type OutputTab = 'original' | 'simplified' | 'summary';
interface OutputDisplayProps {
  originalText: string;
  simplifiedText: string;
  summaryText: string;
  readingStyles: React.CSSProperties;
  activeTab: OutputTab;
  onTabChange: (tab: OutputTab) => void;
  onEnterFocusMode: () => void;
}
export function OutputDisplay({
  originalText,
  simplifiedText,
  summaryText,
  readingStyles,
  activeTab,
  onTabChange,
  onEnterFocusMode,
}: OutputDisplayProps) {
  const [copied, setCopied] = useState(false);

  const currentText = 
    activeTab === 'original' ? originalText :
    activeTab === 'simplified' ? simplifiedText :
    summaryText;

  const handleCopy = async () => {
    if (!currentText) return;
    try {
      await navigator.clipboard.writeText(currentText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const hasContent = originalText || simplifiedText || summaryText;

  if (!hasContent) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-4">
          <FileText className="w-8 h-8 text-muted-foreground/50" />
        </div>
        <h3 className="text-lg font-medium text-muted-foreground mb-1">No output yet</h3>
        <p className="text-sm text-muted-foreground/70 max-w-sm">
          Enter some text above and click Simplify or Summarize to see the results here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-muted-foreground">Output</h2>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onEnterFocusMode}
            className="text-xs"
            disabled={!currentText}
          >
            <Eye className="w-3.5 h-3.5 mr-1.5" />
            Focus Mode
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            disabled={!currentText}
            className="text-xs"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 mr-1.5 text-green-500" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 mr-1.5" />
                Copy
              </>
            )}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => onTabChange(v as OutputTab)}>
        <TabsList className="w-full grid grid-cols-3">
          <TabsTrigger value="original" className="flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Original</span>
          </TabsTrigger>
          <TabsTrigger 
            value="simplified" 
            className="flex items-center gap-1.5"
            disabled={!simplifiedText}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Simplified</span>
          </TabsTrigger>
          <TabsTrigger 
            value="summary" 
            className="flex items-center gap-1.5"
            disabled={!summaryText}
          >
            <List className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Summary</span>
          </TabsTrigger>
        </TabsList>

        <div className="mt-4 p-6 rounded-xl bg-card border border-border min-h-[300px]">
          <TabsContent value="original" className="mt-0">
            <div className="reading-text prose prose-slate dark:prose-invert max-w-none" style={readingStyles}>
              {originalText ? (
                originalText.split('\n').map((paragraph, i) => (
                  <p key={i} className="mb-4 last:mb-0">{paragraph || '\u00A0'}</p>
                ))
              ) : (
                <p className="text-muted-foreground italic">No original text</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="simplified" className="mt-0">
            <div className="reading-text prose prose-slate dark:prose-invert max-w-none" style={readingStyles}>
              {simplifiedText ? (
                simplifiedText.split('\n').map((paragraph, i) => (
                  <p key={i} className="mb-4 last:mb-0">{paragraph || '\u00A0'}</p>
                ))
              ) : (
                <p className="text-muted-foreground italic">Click "Simplify" to generate simplified text</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="summary" className="mt-0">
            <div className="reading-text prose prose-slate dark:prose-invert max-w-none" style={readingStyles}>
              {summaryText ? (
                summaryText.split('\n').map((line, i) => (
                  <p key={i} className="mb-3 last:mb-0">{line || '\u00A0'}</p>
                ))
              ) : (
                <p className="text-muted-foreground italic">Click "Summarize" to generate a summary</p>
              )}
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}