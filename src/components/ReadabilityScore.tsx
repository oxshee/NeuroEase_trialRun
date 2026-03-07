import { GraduationCap, TrendingUp, TrendingDown, Minus } from "lucide-react";
interface ReadabilityScoreProps {
  originalScore: number | null;
  processedScore: number | null;
  isLoading?: boolean;
}

function getGradeLevel(score: number): string {
  if (score >= 90) return 'Grade 5';
  if (score >= 80) return 'Grade 6';
  if (score >= 70) return 'Grade 7';
  if (score >= 60) return 'Grade 8-9';
  if (score >= 50) return 'Grade 10-12';
  if (score >= 30) return 'College';
  return 'Graduate';
}

function getScoreColor(score: number): string {
  if (score >= 70) return 'text-green-500';
  if (score >= 50) return 'text-yellow-500';
  return 'text-red-500';
}

function getScoreBg(score: number): string {
  if (score >= 70) return 'bg-green-500/10';
  if (score >= 50) return 'bg-yellow-500/10';
  return 'bg-red-500/10';
}
export function ReadabilityScore({ originalScore, processedScore, isLoading }: ReadabilityScoreProps) {
  if (originalScore === null && !isLoading) return null;

  const improvement = originalScore !== null && processedScore !== null
    ? processedScore - originalScore
    : null;

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 rounded-xl bg-card border border-border">
      <div className="flex items-center gap-2">
        <GraduationCap className="w-5 h-5 text-muted-foreground" />
        <span className="text-sm font-medium">Readability</span>
      </div>

      {isLoading ? (
        <div className="flex items-center gap-2">
          <div className="w-16 h-6 bg-muted animate-pulse rounded" />
        </div>
      ) : (
        <div className="flex items-center gap-4">
          {originalScore !== null && (
            <div className={`px-3 py-1.5 rounded-lg ${getScoreBg(originalScore)}`}>
              <span className="text-xs text-muted-foreground mr-1">Original:</span>
              <span className={`font-semibold ${getScoreColor(originalScore)}`}>
                {getGradeLevel(originalScore)}
              </span>
            </div>
          )}

          {processedScore !== null && (
            <>
              <div className="flex items-center text-muted-foreground">
                <span className="text-lg">→</span>
              </div>
              <div className={`px-3 py-1.5 rounded-lg ${getScoreBg(processedScore)}`}>
                <span className="text-xs text-muted-foreground mr-1">Simplified:</span>
                <span className={`font-semibold ${getScoreColor(processedScore)}`}>
                  {getGradeLevel(processedScore)}
                </span>
              </div>
            </>
          )}

          {improvement !== null && (
            <div className={`flex items-center gap-1 px-3 py-1.5 rounded-lg ${
              improvement > 0 ? 'bg-green-500/10 text-green-500' :
              improvement < 0 ? 'bg-red-500/10 text-red-500' :
              'bg-muted text-muted-foreground'
            }`}>
              {improvement > 0 ? (
                <TrendingUp className="w-4 h-4" />
              ) : improvement < 0 ? (
                <TrendingDown className="w-4 h-4" />
              ) : (
                <Minus className="w-4 h-4" />
              )}
              <span className="text-sm font-medium">
                {improvement > 0 ? `+${improvement.toFixed(0)}` : improvement.toFixed(0)} pts
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}