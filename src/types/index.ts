export interface River {
  id: string;
  name: string;
  coordinates: { lat: number; lon: number };
  species: string[];
  flowRate?: number;
  flowStatus?: 'low' | 'optimal' | 'high';
}

export interface WeatherConditions {
  temperature: number;
  pressure: number;
  windSpeed: number;
  windDirection: string;
  cloudCover: number;
  precipitation: number;
  humidity: number;
}

export interface InsectHatch {
  name: string;
  type: 'stonefly' | 'mayfly' | 'caddisfly' | 'midge' | 'dragonfly' | 'damselfly';
  size: string;
  peakActivity: string;
  lifestage: string;
  active: boolean;
}

export interface FlyRecommendation {
  id: string;
  name: string;
  size: string;
  type: string;
  matchesInsect: string;
  confidence: number;
  description: string;
  image?: string;
}

export interface FishingAdvice {
  location: string;
  technique: string;
  depth: string;
  presentation: string;
  timeOfDay: string;
}
