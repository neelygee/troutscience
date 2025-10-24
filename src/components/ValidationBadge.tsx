import { Badge } from './ui/badge';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface ValidationBadgeProps {
  isValidated: boolean;
  isValidating: boolean;
  confidence: number | null;
}

export function ValidationBadge({ isValidated, isValidating, confidence }: ValidationBadgeProps) {
  if (isValidating) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Badge variant="outline" className="gap-1.5 text-xs">
              <Loader2 className="w-3 h-3 animate-spin" />
              Validating
            </Badge>
          </TooltipTrigger>
          <TooltipContent>
            <p>AI is analyzing these recommendations...</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  if (isValidated && confidence !== null) {
    const getConfidenceColor = () => {
      if (confidence >= 90) return 'bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30';
      if (confidence >= 75) return 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30';
      return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/30';
    };

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Badge className={`gap-1.5 text-xs ${getConfidenceColor()}`}>
              <CheckCircle2 className="w-3 h-3" />
              AI Verified
            </Badge>
          </TooltipTrigger>
          <TooltipContent>
            <p>These recommendations have been validated by AI</p>
            <p className="text-xs text-muted-foreground mt-1">
              Confidence: {confidence}%
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return null;
}
