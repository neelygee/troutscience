import { River } from '../types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MapPin, Fish } from 'lucide-react';
import { Badge } from './ui/badge';

interface RiverSelectorProps {
  rivers: River[];
  selectedRiver: River | null;
  onRiverSelect: (riverId: string) => void;
}

export function RiverSelector({ rivers, selectedRiver, onRiverSelect }: RiverSelectorProps) {
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-full bg-primary/10">
          <MapPin className="w-5 h-5 text-primary" />
        </div>
        <div>
          <label className="block text-lg font-medium text-foreground">
            Select Your River
          </label>
          <p className="text-sm text-muted-foreground">
            Choose a Washington State waterway
          </p>
        </div>
      </div>

      <Select value={selectedRiver?.id} onValueChange={onRiverSelect}>
        <SelectTrigger className="w-full h-14 bg-white border-2 border-primary/20 hover:border-primary/40 transition-colors rounded-xl">
          <SelectValue placeholder="Choose a river..." />
        </SelectTrigger>
        <SelectContent className="rounded-xl">
          {rivers.map((river) => (
            <SelectItem 
              key={river.id} 
              value={river.id}
              className="cursor-pointer py-3"
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-medium">{river.name}</span>
                <Badge 
                  variant="secondary" 
                  className={`ml-3 ${
                    river.flowStatus === 'optimal' ? 'bg-green-100 text-green-800' :
                    river.flowStatus === 'high' ? 'bg-blue-100 text-blue-800' :
                    'bg-orange-100 text-orange-800'
                  }`}
                >
                  {river.flowStatus}
                </Badge>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      {selectedRiver && (
        <div className="mt-4 p-5 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/20">
          <div className="flex items-center gap-2 mb-3">
            <Fish className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Target Species</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedRiver.species.map((species) => (
              <span
                key={species}
                className="px-3 py-1.5 bg-white border border-primary/30 text-primary rounded-lg text-sm font-medium shadow-sm"
              >
                {species}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
