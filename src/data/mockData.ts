import { River, WeatherConditions, InsectHatch, FlyRecommendation } from '../types';

export const washingtonRivers: River[] = [
  {
    id: 'cedar',
    name: 'Cedar River',
    coordinates: { lat: 47.4461, lon: -121.7542 },
    species: ['Rainbow Trout', 'Cutthroat Trout', 'Kokanee Salmon'],
    flowRate: 680,
    flowStatus: 'optimal'
  },
  {
    id: 'columbia',
    name: 'Columbia River',
    coordinates: { lat: 46.2019, lon: -119.1370 },
    species: ['Rainbow Trout', 'Smallmouth Bass', 'Walleye'],
    flowRate: 85000,
    flowStatus: 'high'
  },
  {
    id: 'methow',
    name: 'Methow River',
    coordinates: { lat: 48.3564, lon: -120.1856 },
    species: ['Rainbow Trout', 'Cutthroat Trout', 'Bull Trout'],
    flowRate: 890,
    flowStatus: 'optimal'
  },
  {
    id: 'queets',
    name: 'Queets River',
    coordinates: { lat: 47.6088, lon: -124.3228 },
    species: ['Rainbow Trout', 'Cutthroat Trout', 'Steelhead', 'Dolly Varden'],
    flowRate: 3450,
    flowStatus: 'optimal'
  },
  {
    id: 'skagit',
    name: 'Skagit River',
    coordinates: { lat: 48.4748, lon: -121.5525 },
    species: ['Rainbow Trout', 'Cutthroat Trout', 'Steelhead', 'Dolly Varden'],
    flowRate: 12500,
    flowStatus: 'high'
  },
  {
    id: 'wenatchee',
    name: 'Wenatchee River',
    coordinates: { lat: 47.4235, lon: -120.6620 },
    species: ['Rainbow Trout', 'Bull Trout', 'Mountain Whitefish'],
    flowRate: 1560,
    flowStatus: 'optimal'
  },
  {
    id: 'yakima',
    name: 'Yakima River',
    coordinates: { lat: 46.6021, lon: -120.5059 },
    species: ['Rainbow Trout', 'Cutthroat Trout', 'Brown Trout'],
    flowRate: 2340,
    flowStatus: 'optimal'
  }
];

export const getCurrentWeather = (riverId: string): WeatherConditions => {
  // Mock NOAA weather data
  const weatherPatterns: Record<string, WeatherConditions> = {
    yakima: {
      temperature: 58,
      pressure: 30.12,
      windSpeed: 8,
      windDirection: 'SW',
      cloudCover: 35,
      precipitation: 0,
      humidity: 62
    },
    methow: {
      temperature: 52,
      pressure: 29.98,
      windSpeed: 12,
      windDirection: 'NW',
      cloudCover: 60,
      precipitation: 0.02,
      humidity: 71
    },
    skagit: {
      temperature: 55,
      pressure: 29.85,
      windSpeed: 15,
      windDirection: 'W',
      cloudCover: 85,
      precipitation: 0.15,
      humidity: 88
    },
    wenatchee: {
      temperature: 56,
      pressure: 30.08,
      windSpeed: 6,
      windDirection: 'E',
      cloudCover: 25,
      precipitation: 0,
      humidity: 58
    },
    columbia: {
      temperature: 62,
      pressure: 30.15,
      windSpeed: 10,
      windDirection: 'SE',
      cloudCover: 20,
      precipitation: 0,
      humidity: 55
    },
    queets: {
      temperature: 51,
      pressure: 29.82,
      windSpeed: 14,
      windDirection: 'W',
      cloudCover: 75,
      precipitation: 0.08,
      humidity: 85
    },
    cedar: {
      temperature: 54,
      pressure: 30.02,
      windSpeed: 7,
      windDirection: 'SW',
      cloudCover: 50,
      precipitation: 0.01,
      humidity: 68
    }
  };
  
  return weatherPatterns[riverId] || weatherPatterns.yakima;
};

export const getSeasonalInsects = (month: number): InsectHatch[] => {
  // October insects for Washington
  if (month === 9) { // October (0-indexed)
    return [
      {
        name: 'October Caddis',
        type: 'caddisfly',
        size: '#8-10',
        peakActivity: 'Late afternoon',
        lifestage: 'Adult',
        active: true
      },
      {
        name: 'Blue-Winged Olive',
        type: 'mayfly',
        size: '#18-20',
        peakActivity: 'Midday',
        lifestage: 'Dun/Emerger',
        active: true
      },
      {
        name: 'Midges',
        type: 'midge',
        size: '#20-24',
        peakActivity: 'All day',
        lifestage: 'Pupa/Adult',
        active: true
      },
      {
        name: 'Fall Stonefly',
        type: 'stonefly',
        size: '#12-14',
        peakActivity: 'Morning',
        lifestage: 'Adult',
        active: true
      }
    ];
  }
  
  // Default fall hatches
  return [
    {
      name: 'October Caddis',
      type: 'caddisfly',
      size: '#8-10',
      peakActivity: 'Late afternoon',
      lifestage: 'Adult',
      active: true
    },
    {
      name: 'Blue-Winged Olive',
      type: 'mayfly',
      size: '#18-20',
      peakActivity: 'Midday',
      lifestage: 'Dun',
      active: true
    },
    {
      name: 'Midges',
      type: 'midge',
      size: '#20-24',
      peakActivity: 'All day',
      lifestage: 'Pupa/Adult',
      active: true
    }
  ];
};

export const getFlyRecommendations = (
  weather: WeatherConditions,
  insects: InsectHatch[],
  flowStatus: string
): FlyRecommendation[] => {
  const recommendations: FlyRecommendation[] = [];
  
  // October Caddis recommendation
  if (insects.some(i => i.name === 'October Caddis')) {
    recommendations.push({
      id: 'october-caddis',
      name: 'Stimulator (Orange)',
      size: '#8-10',
      type: 'Dry Fly - Caddis',
      matchesInsect: 'October Caddis',
      confidence: 92,
      description: 'Large orange/brown caddis pattern. Excellent for October hatches in afternoon light.'
    });
  }
  
  // BWO recommendation
  if (insects.some(i => i.name === 'Blue-Winged Olive')) {
    recommendations.push({
      id: 'bwo-parachute',
      name: 'Parachute Adams',
      size: '#18-20',
      type: 'Dry Fly - Mayfly',
      matchesInsect: 'Blue-Winged Olive',
      confidence: 88,
      description: 'Classic mayfly pattern. Works well in overcast conditions when BWOs are active.'
    });
  }
  
  // Midge recommendation
  if (insects.some(i => i.name === 'Midges') || weather.cloudCover > 60) {
    recommendations.push({
      id: 'griffiths-gnat',
      name: "Griffith's Gnat",
      size: '#20-22',
      type: 'Dry Fly - Midge',
      matchesInsect: 'Midges',
      confidence: 85,
      description: 'Small midge cluster pattern. Perfect for calm water and steady midge activity.'
    });
  }
  
  return recommendations.slice(0, 3);
};
