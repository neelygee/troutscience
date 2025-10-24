import { useEffect, useState } from 'react';
import { River, WeatherConditions, InsectHatch, FlyRecommendation } from '../types';
import { validateRecommendations } from '../services/ollamaService';
import {
  generateCacheKey,
  getCachedValidation,
  setCachedValidation,
  getWeatherPattern,
  getSeason
} from '../services/validationCache';

interface ValidationStatus {
  isValidated: boolean;
  isValidating: boolean;
  confidence: number | null;
}

/**
 * Hook that automatically validates recommendations in the background
 * Only validates if this specific combination hasn't been validated before
 */
export function useBackgroundValidation(
  river: River | null,
  weather: WeatherConditions | null,
  insects: InsectHatch[],
  recommendations: FlyRecommendation[]
): ValidationStatus {
  const [validationStatus, setValidationStatus] = useState<ValidationStatus>({
    isValidated: false,
    isValidating: false,
    confidence: null
  });

  useEffect(() => {
    async function validateInBackground() {
      if (!river || !weather || recommendations.length === 0) {
        setValidationStatus({
          isValidated: false,
          isValidating: false,
          confidence: null
        });
        return;
      }

      // Generate cache key for this combination
      const season = getSeason(new Date().getMonth());
      const weatherPattern = getWeatherPattern(
        weather.temperature,
        weather.cloudCover,
        weather.pressure
      );
      const cacheKey = generateCacheKey(
        river.id,
        season,
        river.flowStatus || 'optimal',
        weatherPattern
      );

      // Check if we already have validation for this combination
      const cachedValidation = await getCachedValidation(cacheKey);
      
      if (cachedValidation) {
        // Use cached result - no need to re-validate
        setValidationStatus({
          isValidated: true,
          isValidating: false,
          confidence: cachedValidation.confidence
        });
        return;
      }

      // No cached result - validate in background
      setValidationStatus(prev => ({
        ...prev,
        isValidating: true
      }));

      try {
        console.log(`🤖 Running AI validation for ${cacheKey}...`);
        
        const validation = await validateRecommendations({
          river,
          weather,
          insects,
          recommendations
        });

        // Cache the result
        await setCachedValidation(cacheKey, validation);

        setValidationStatus({
          isValidated: true,
          isValidating: false,
          confidence: validation.confidence
        });

        console.log(`✓ AI validation complete: ${validation.confidence}% confidence`);
      } catch (error) {
        console.error('Background validation failed:', error);
        setValidationStatus({
          isValidated: false,
          isValidating: false,
          confidence: null
        });
      }
    }

    validateInBackground();
  }, [river?.id, weather, insects, recommendations]);

  return validationStatus;
}
