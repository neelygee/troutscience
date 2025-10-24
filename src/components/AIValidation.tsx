import { OllamaValidation } from '../services/ollamaService';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Brain, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface AIValidationProps {
  validation: OllamaValidation | null;
  onValidate: () => void;
  isLoading: boolean;
}

export function AIValidation({ validation, onValidate, isLoading }: AIValidationProps) {
  return (
    <Card className="glass-card border-2 border-primary/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-primary/10">
              <Brain className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">AI Validation</CardTitle>
              <p className="text-sm text-muted-foreground">Powered by Ollama LLM</p>
            </div>
          </div>
          <Button
            onClick={onValidate}
            disabled={isLoading}
            variant="outline"
            size="sm"
            className="border-primary text-primary hover:bg-primary hover:text-white"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Validating...
              </>
            ) : (
              <>
                <Brain className="w-4 h-4 mr-2" />
                Validate
              </>
            )}
          </Button>
        </div>
      </CardHeader>

      {validation && (
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            {validation.isValid ? (
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-600" />
            )}
            <Badge
              variant={validation.isValid ? 'default' : 'secondary'}
              className={validation.isValid ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}
            >
              {validation.isValid ? 'Recommendations Validated' : 'Review Needed'}
            </Badge>
          </div>

          {validation.feedback && (
            <div className="p-4 rounded-lg bg-muted/50 border border-border">
              <p className="text-sm leading-relaxed">{validation.feedback}</p>
            </div>
          )}

          {validation.suggestions && validation.suggestions.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">AI Suggestions:</h4>
              <ul className="space-y-2">
                {validation.suggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <span className="text-accent mt-1">•</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-3 border-t border-border text-xs text-muted-foreground">
            Validated at {new Date(validation.timestamp).toLocaleTimeString()}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
