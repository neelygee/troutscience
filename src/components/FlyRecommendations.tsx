import { FlyRecommendation } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckCircle2, TrendingUp, Award } from 'lucide-react';

interface FlyRecommendationsProps {
  recommendations: FlyRecommendation[];
  selectedFly: FlyRecommendation | null;
  onSelectFly: (fly: FlyRecommendation) => void;
}

export function FlyRecommendations({
  recommendations,
  selectedFly,
  onSelectFly
}: FlyRecommendationsProps) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 80) return 'text-blue-600';
    return 'text-amber-600';
  };

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 90) return 'bg-green-50 text-green-700 border-green-200';
    if (confidence >= 80) return 'bg-blue-50 text-blue-700 border-blue-200';
    return 'bg-amber-50 text-amber-700 border-amber-200';
  };

  return (
    <Card className="glass-card rounded-2xl border-2 border-primary/10 shadow-xl overflow-hidden">
      <CardHeader className="bg-gradient-to-br from-primary/5 to-primary/10 border-b border-primary/10 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-primary/10">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-2xl mb-1">Recommended Dry Flies</CardTitle>
            <p className="text-sm text-muted-foreground">
              Based on current conditions and insect activity
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-6 pb-6">
        <div className="space-y-3">
          {recommendations.map((fly, index) => {
            const isSelected = selectedFly?.id === fly.id;
            
            return (
              <div
                key={fly.id}
                className={`relative rounded-xl border-2 transition-all duration-300 overflow-hidden ${
                  isSelected
                    ? 'border-primary bg-gradient-to-br from-primary/10 to-primary/5 shadow-lg'
                    : 'border-gray-200 bg-white hover:border-primary/40 hover:shadow-md'
                }`}
              >
                {/* Rank Badge */}
                {index === 0 && !isSelected && (
                  <div className="absolute top-3 right-3">
                    <Award className="w-5 h-5 text-accent fill-accent" />
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-lg">{fly.name}</h4>
                        {isSelected && (
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="outline" className="border-primary/30">
                          {fly.size}
                        </Badge>
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {fly.type}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Match</div>
                      <Badge className={`${getConfidenceBadge(fly.confidence)} border text-lg px-2 py-1`}>
                        {fly.confidence}%
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {fly.description}
                  </p>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">Matches:</span>
                      <span className="text-sm font-medium text-primary">{fly.matchesInsect}</span>
                    </div>
                    <Button
                      size="sm"
                      variant={isSelected ? 'default' : 'outline'}
                      onClick={() => onSelectFly(fly)}
                      className={isSelected 
                        ? 'bg-primary hover:bg-primary/90 text-white' 
                        : 'border-primary text-primary hover:bg-primary hover:text-white'
                      }
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          Selected
                        </>
                      ) : (
                        'Select Fly'
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {recommendations.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No recommendations available</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
