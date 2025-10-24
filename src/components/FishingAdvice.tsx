import { FlyRecommendation, River } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Target, MapPin, Waves, Clock, Move, Lightbulb } from 'lucide-react';

interface FishingAdviceProps {
  selectedFly: FlyRecommendation;
  river: River;
}

export function FishingAdvice({ selectedFly, river }: FishingAdviceProps) {
  // Generate advice based on fly type and river conditions
  const getAdvice = () => {
    const baseAdvice = {
      location: '',
      technique: '',
      depth: '',
      presentation: '',
      timeOfDay: ''
    };

    if (selectedFly.matchesInsect === 'October Caddis') {
      baseAdvice.location = 'Target riffles and runs near overhanging vegetation. Look for areas with moderate current where caddis emerge and skitter across the surface.';
      baseAdvice.technique = 'Use a dead drift through runs, then add occasional twitches to imitate egg-laying females. Cast upstream and let the fly drift naturally.';
      baseAdvice.depth = 'Surface (dry fly)';
      baseAdvice.presentation = 'Start with a drag-free drift. If no strikes, add slight twitches or short strips to create movement.';
      baseAdvice.timeOfDay = 'Late afternoon (2-6 PM) is prime time for October Caddis hatches.';
    } else if (selectedFly.matchesInsect === 'Blue-Winged Olive') {
      baseAdvice.location = 'Focus on slower pools and soft water edges. BWOs prefer calm water during emergence.';
      baseAdvice.technique = 'Delicate presentations are key. Use long, fine tippets (6X or 7X) and gentle casts to avoid spooking fish.';
      baseAdvice.depth = 'Surface film';
      baseAdvice.presentation = 'Dead drift is essential. Allow the fly to sit in the surface film like a natural dun or emerger.';
      baseAdvice.timeOfDay = 'Midday (10 AM - 2 PM), especially on overcast days or during light drizzle.';
    } else if (selectedFly.matchesInsect === 'Midges') {
      baseAdvice.location = 'Fish slow pools, back eddies, and tail-outs. Midges hatch in calm water where fish can easily sip them.';
      baseAdvice.technique = 'Use fine tippets (6X-7X) and delicate presentations. Watch for subtle rises and rising bubbles.';
      baseAdvice.depth = 'Surface film or just below';
      baseAdvice.presentation = 'Extremely slow, drag-free drift. Let the fly sit motionless in feeding lanes.';
      baseAdvice.timeOfDay = 'All day, but especially productive in morning and evening during low light.';
    }

    return baseAdvice;
  };

  const advice = getAdvice();

  return (
    <Card className="glass-card rounded-2xl border-2 border-accent/40 shadow-xl overflow-hidden bg-gradient-to-br from-accent/5 to-accent/10">
      <CardHeader className="bg-gradient-to-br from-accent/20 to-accent/10 border-b border-accent/30 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-accent/30">
            <Target className="w-5 h-5 text-accent-foreground" />
          </div>
          <div>
            <CardTitle className="text-2xl mb-1">Fishing Strategy</CardTitle>
            <p className="text-sm text-muted-foreground">
              Tactical advice for {river.name}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-6 pb-6 space-y-6">
        {/* Selected Pattern Info */}
        <Alert className="bg-white border-2 border-primary/20">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-full bg-primary/10 mt-0.5">
              <svg viewBox="0 0 100 100" className="w-5 h-5 text-primary">
                <line x1="30" y1="50" x2="70" y2="50" stroke="currentColor" strokeWidth="4"/>
                <line x1="40" y1="40" x2="50" y2="50" stroke="currentColor" strokeWidth="2.5"/>
                <line x1="40" y1="60" x2="50" y2="50" stroke="currentColor" strokeWidth="2.5"/>
                <line x1="60" y1="40" x2="50" y2="50" stroke="currentColor" strokeWidth="2.5"/>
                <line x1="60" y1="60" x2="50" y2="50" stroke="currentColor" strokeWidth="2.5"/>
                <circle cx="65" cy="50" r="5" fill="currentColor"/>
              </svg>
            </div>
            <AlertDescription>
              <div className="font-medium mb-1">Selected Pattern</div>
              <div className="text-sm">
                <span className="font-semibold">{selectedFly.name}</span> ({selectedFly.size}) - 
                Matches <span className="text-primary font-medium">{selectedFly.matchesInsect}</span>
              </div>
            </AlertDescription>
          </div>
        </Alert>

        {/* Strategy Sections */}
        <div className="space-y-5">
          <div className="flex gap-4 p-4 bg-white rounded-xl border border-gray-200">
            <div className="flex-shrink-0">
              <div className="p-2 rounded-lg bg-primary/10">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="flex-1">
              <h4 className="mb-2 text-primary">Where to Fish</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{advice.location}</p>
            </div>
          </div>

          <div className="flex gap-4 p-4 bg-white rounded-xl border border-gray-200">
            <div className="flex-shrink-0">
              <div className="p-2 rounded-lg bg-primary/10">
                <Move className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="flex-1">
              <h4 className="mb-2 text-primary">Technique</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{advice.technique}</p>
            </div>
          </div>

          <div className="flex gap-4 p-4 bg-white rounded-xl border border-gray-200">
            <div className="flex-shrink-0">
              <div className="p-2 rounded-lg bg-primary/10">
                <Waves className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="flex-1">
              <h4 className="mb-2 text-primary">Presentation</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{advice.presentation}</p>
            </div>
          </div>

          <div className="flex gap-4 p-4 bg-white rounded-xl border border-gray-200">
            <div className="flex-shrink-0">
              <div className="p-2 rounded-lg bg-primary/10">
                <Clock className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="flex-1">
              <h4 className="mb-2 text-primary">Best Time</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{advice.timeOfDay}</p>
            </div>
          </div>
        </div>

        {/* Conservation Tip */}
        <div className="pt-4 border-t border-accent/30">
          <div className="flex gap-3 p-4 bg-white rounded-xl border-2 border-accent/30">
            <Lightbulb className="w-5 h-5 text-accent-foreground flex-shrink-0 mt-0.5" />
            <p className="text-sm leading-relaxed">
              <span className="font-medium text-accent-foreground">Conservation Reminder:</span> Always check current fishing regulations for {river.name} and ensure you have 
              the proper licenses. Practice catch-and-release when appropriate to preserve our fisheries.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
