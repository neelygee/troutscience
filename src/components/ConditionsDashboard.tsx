import { WeatherConditions, River } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Cloud, Droplets, Wind, Gauge, Thermometer, Activity } from 'lucide-react';
import { Badge } from './ui/badge';

interface ConditionsDashboardProps {
  weather: WeatherConditions;
  river: River;
}

export function ConditionsDashboard({ weather, river }: ConditionsDashboardProps) {
  const getFlowStatusColor = (status: string) => {
    switch (status) {
      case 'low': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'optimal': return 'bg-green-100 text-green-800 border-green-200';
      case 'high': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const conditions = [
    {
      icon: <Thermometer className="w-5 h-5" />,
      label: 'Temperature',
      value: `${weather.temperature}°F`,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      icon: <Gauge className="w-5 h-5" />,
      label: 'Pressure',
      value: `${weather.pressure} inHg`,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: <Wind className="w-5 h-5" />,
      label: 'Wind',
      value: `${weather.windSpeed} mph`,
      subValue: weather.windDirection,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50'
    },
    {
      icon: <Cloud className="w-5 h-5" />,
      label: 'Cloud Cover',
      value: `${weather.cloudCover}%`,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    },
    {
      icon: <Droplets className="w-5 h-5" />,
      label: 'Precipitation',
      value: `${weather.precipitation}"`,
      color: 'text-blue-700',
      bgColor: 'bg-blue-50'
    },
    {
      icon: <Activity className="w-5 h-5" />,
      label: 'River Flow',
      value: `${river.flowRate?.toLocaleString()} cfs`,
      color: 'text-primary',
      bgColor: 'bg-primary/5'
    }
  ];

  return (
    <Card className="glass-card rounded-2xl border-2 border-primary/10 shadow-xl overflow-hidden">
      <CardHeader className="bg-gradient-to-br from-primary/5 to-primary/10 border-b border-primary/10 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl mb-1">Current Conditions</CardTitle>
            <p className="text-sm text-muted-foreground">Live data from NOAA & USGS</p>
          </div>
          {river.flowStatus && (
            <Badge className={`${getFlowStatusColor(river.flowStatus)} border capitalize px-3 py-1`}>
              {river.flowStatus}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-6 pb-6">
        <div className="grid grid-cols-2 gap-4">
          {conditions.map((condition, index) => (
            <div 
              key={index} 
              className={`${condition.bgColor} p-4 rounded-xl border border-${condition.color}/10 transition-all hover:shadow-md`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`${condition.color}`}>
                  {condition.icon}
                </div>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  {condition.label}
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <div className={`${condition.color} text-2xl font-semibold`}>
                  {condition.value}
                </div>
                {condition.subValue && (
                  <span className="text-sm text-muted-foreground">
                    {condition.subValue}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-accent/20 border border-accent/30 rounded-xl">
          <p className="text-sm text-center">
            <span className="font-medium text-accent-foreground">Perfect conditions</span> for dry fly fishing
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
