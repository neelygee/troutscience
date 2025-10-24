import { WeatherConditions, InsectHatch, FlyRecommendation, River } from '../types';

export interface OllamaValidation {
  isValidating: boolean;
  validated: boolean;
  confidence: number;
  insights: string[];
  suggestions: string[];
  timestamp: Date;
}

/**
 * Mock Ollama service - In production, this would connect to:
 * - Local Ollama instance (http://localhost:11434)
 * - Or Supabase Edge Function that connects to Ollama
 * 
 * Example production implementation:
 * const response = await fetch('http://localhost:11434/api/generate', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({
 *     model: 'llama2',
 *     prompt: generatePrompt(context),
 *     stream: false
 *   })
 * });
 */

interface ValidationContext {
  river: River;
  weather: WeatherConditions;
  insects: InsectHatch[];
  recommendations: FlyRecommendation[];
}

export async function validateRecommendations(
  context: ValidationContext
): Promise<OllamaValidation> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Mock LLM analysis based on context
  const insights: string[] = [];
  const suggestions: string[] = [];
  let confidence = 85;

  // Analyze weather conditions
  if (context.weather.cloudCover > 70) {
    insights.push("Overcast conditions are ideal for Blue-Winged Olive hatches. Fish tend to be less spooky in low light.");
    confidence += 5;
  }

  if (context.weather.temperature < 55) {
    insights.push("Cooler water temperatures slow insect activity. Focus on midday hatches when water warms slightly.");
  }

  if (context.weather.pressure < 30.0) {
    insights.push("Low barometric pressure often triggers increased feeding activity. Good conditions for surface takes.");
    confidence += 3;
  }

  // Analyze flow conditions
  if (context.river.flowStatus === 'high') {
    suggestions.push("High flow conditions: Consider larger, more visible flies. Fish will be holding in slower pockets and eddies.");
    confidence -= 8;
  } else if (context.river.flowStatus === 'low') {
    suggestions.push("Low, clear water requires stealthy approach. Use longer tippets (6X-7X) and smaller flies.");
  }

  // Analyze insect match
  const hasOctoberCaddis = context.insects.some(i => i.name === 'October Caddis');
  const hasBWO = context.insects.some(i => i.name === 'Blue-Winged Olive');
  
  if (hasOctoberCaddis && context.weather.temperature > 50) {
    insights.push("October Caddis are most active in afternoon warmth. Look for adults skating across riffles.");
    confidence += 7;
  }

  if (hasBWO && context.weather.cloudCover > 50) {
    insights.push("BWO hatches are enhanced by overcast skies. Expect prolonged emergence periods.");
    confidence += 5;
  }

  // Time-based insights
  const hour = new Date().getHours();
  if (hour >= 14 && hour <= 18 && hasOctoberCaddis) {
    insights.push("Current time aligns perfectly with October Caddis peak activity (2-6 PM).");
    confidence += 5;
  }

  // Species-specific advice
  if (context.river.species.includes('Rainbow Trout')) {
    suggestions.push("Rainbow trout in Washington rivers are aggressive feeders. Don't be afraid to add movement to your presentation.");
  }

  if (context.river.species.includes('Cutthroat Trout')) {
    suggestions.push("Cutthroat are opportunistic. They'll often take dry flies even when no visible hatch is occurring.");
  }

  // Validation check
  const recommendationQuality = context.recommendations.every(r => r.confidence > 80);
  if (recommendationQuality) {
    insights.push("All recommendations show strong pattern-to-insect correlation. High probability of success.");
  }

  // Cap confidence
  confidence = Math.min(confidence, 98);

  return {
    isValidating: false,
    validated: true,
    confidence,
    insights: insights.slice(0, 4), // Limit to top 4 insights
    suggestions: suggestions.slice(0, 3), // Limit to top 3 suggestions
    timestamp: new Date()
  };
}

export function generateOllamaPrompt(context: ValidationContext): string {
  return `You are an expert fly fishing guide analyzing conditions for ${context.river.name} in Washington State.

Current Conditions:
- Temperature: ${context.weather.temperature}°F
- Pressure: ${context.weather.pressure} inHg
- Cloud Cover: ${context.weather.cloudCover}%
- Wind: ${context.weather.windSpeed} mph ${context.weather.windDirection}
- River Flow: ${context.river.flowRate} cfs (${context.river.flowStatus})

Active Insects:
${context.insects.map(i => `- ${i.name} (${i.type}, ${i.size}) - Peak: ${i.peakActivity}`).join('\n')}

Recommended Flies:
${context.recommendations.map(r => `- ${r.name} (${r.size}) - ${r.confidence}% match to ${r.matchesInsect}`).join('\n')}

Target Species: ${context.river.species.join(', ')}

Provide:
1. Validation of these fly recommendations (are they appropriate?)
2. Key insights about current conditions
3. Tactical suggestions for maximizing success
4. Overall confidence score (0-100)

Keep response concise and actionable for an angler on the water.`;
}
