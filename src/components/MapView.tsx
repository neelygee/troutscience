import { River } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Map, Navigation, MapPin } from 'lucide-react';

interface MapViewProps {
  river: River;
}

export function MapView({ river }: MapViewProps) {
  return (
    <Card className="glass-card rounded-2xl border-2 border-primary/10 shadow-xl overflow-hidden">
      <CardHeader className="bg-gradient-to-br from-primary/5 to-primary/10 border-b border-primary/10 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-primary/10">
            <Map className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-2xl mb-1">River Location</CardTitle>
            <p className="text-sm text-muted-foreground">CalTopo topographic view</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-6 pb-6">
        <div className="relative w-full h-[320px] rounded-xl overflow-hidden shadow-inner border-2 border-primary/20">
          {/* Background gradient map */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, #e0f2e9 0%, #b8d4c8 30%, #8cb3a0 60%, #628b7a 100%)'
            }}
          />

          {/* Topographic lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <path d="M 0 100 Q 100 90, 200 100 T 400 100" stroke="#33573B" strokeWidth="1" fill="none"/>
            <path d="M 0 150 Q 120 140, 240 150 T 480 150" stroke="#33573B" strokeWidth="1" fill="none"/>
            <path d="M 0 200 Q 80 190, 160 200 T 320 200" stroke="#33573B" strokeWidth="1" fill="none"/>
            <path d="M 0 250 Q 150 240, 300 250 T 600 250" stroke="#33573B" strokeWidth="1" fill="none"/>
          </svg>

          {/* Mock river path */}
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="riverGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.7"/>
                <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0.7"/>
              </linearGradient>
            </defs>
            <path
              d="M 20 80 Q 120 140, 220 160 T 420 200 T 580 180"
              stroke="url(#riverGradient)"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
            />
            {/* River highlights */}
            <path
              d="M 20 80 Q 120 140, 220 160 T 420 200 T 580 180"
              stroke="white"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              opacity="0.4"
            />
          </svg>
          
          {/* Location marker with animation */}
          <div 
            className="absolute z-10"
            style={{ top: '55%', left: '50%', transform: 'translate(-50%, -50%)' }}
          >
            {/* Pulsing circle */}
            <div className="absolute inset-0 w-16 h-16 -ml-8 -mt-8">
              <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-40"></div>
              <div className="absolute inset-2 bg-accent/60 rounded-full animate-pulse"></div>
            </div>
            {/* Marker */}
            <div className="relative">
              <div className="p-3 bg-white rounded-full shadow-lg border-2 border-accent">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          {/* Location Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 to-transparent p-6 pt-12">
            <div className="flex items-center gap-3 text-white">
              <Navigation className="w-5 h-5" />
              <div>
                <div className="font-semibold text-lg mb-1">{river.name}</div>
                <div className="text-sm opacity-90">
                  {river.coordinates.lat.toFixed(4)}°N, {Math.abs(river.coordinates.lon).toFixed(4)}°W
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/20">
          <p className="text-sm leading-relaxed">
            <span className="font-medium text-primary">Integration Note:</span> In production, this would display an 
            interactive CalTopo map with river access points, boat launches, and topographic features.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
