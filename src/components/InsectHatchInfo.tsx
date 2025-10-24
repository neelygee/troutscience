import { InsectHatch } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Bug, Clock, Activity } from 'lucide-react';
import {
  CaddisflyIllustration,
  MayflyIllustration,
  MidgeIllustration,
  StoneflyIllustration,
  DragonflyIllustration,
  DamselflyIllustration
} from './InsectIllustrations';

interface InsectHatchInfoProps {
  insects: InsectHatch[];
}

export function InsectHatchInfo({ insects }: InsectHatchInfoProps) {
  const getInsectTypeColor = (type: string) => {
    switch (type) {
      case 'caddisfly': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'mayfly': return 'bg-green-50 text-green-700 border-green-200';
      case 'midge': return 'bg-gray-50 text-gray-700 border-gray-200';
      case 'stonefly': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'dragonfly': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'damselfly': return 'bg-cyan-50 text-cyan-700 border-cyan-200';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getInsectIllustration = (type: string) => {
    const className = "w-full h-full text-primary/40";
    switch (type) {
      case 'caddisfly': return <CaddisflyIllustration className={className} />;
      case 'mayfly': return <MayflyIllustration className={className} />;
      case 'midge': return <MidgeIllustration className={className} />;
      case 'stonefly': return <StoneflyIllustration className={className} />;
      case 'dragonfly': return <DragonflyIllustration className={className} />;
      case 'damselfly': return <DamselflyIllustration className={className} />;
      default: return null;
    }
  };

  const activeInsects = insects.filter(i => i.active);

  return (
    <Card className="glass-card rounded-2xl border-2 border-primary/10 shadow-xl overflow-hidden">
      <CardHeader className="bg-gradient-to-br from-primary/5 to-primary/10 border-b border-primary/10 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-primary/10">
            <Bug className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-2xl mb-1">Active Insect Hatches</CardTitle>
            <p className="text-sm text-muted-foreground">
              Seasonal patterns for October in Washington State
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-6 pb-6">
        <div className="space-y-4">
          {activeInsects.map((insect, index) => (
            <div 
              key={index} 
              className="group relative bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              {/* Background Illustration */}
              <div className="absolute right-0 top-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity">
                {getInsectIllustration(insect.type)}
              </div>

              <div className="relative flex items-start gap-4">
                {/* Illustration Circle */}
                <div className="flex-shrink-0 w-20 h-20 rounded-full bg-white border-2 border-primary/20 p-3 shadow-sm">
                  {getInsectIllustration(insect.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-lg mb-2">{insect.name}</h4>
                      <Badge className={`${getInsectTypeColor(insect.type)} border capitalize`}>
                        {insect.type}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-muted-foreground mb-1">Size</div>
                      <div className="text-lg font-semibold text-primary">{insect.size}</div>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-primary mt-0.5" />
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Peak Activity</div>
                        <div className="text-sm font-medium">{insect.peakActivity}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Activity className="w-4 h-4 text-primary mt-0.5" />
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Life Stage</div>
                        <div className="text-sm font-medium capitalize">{insect.lifestage}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {activeInsects.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Bug className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No active hatches for this period</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
