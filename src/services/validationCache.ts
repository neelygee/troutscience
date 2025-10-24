import { OllamaValidation } from './ollamaService';

/**
 * Validation Cache Service
 * 
 * In production, this would be a Supabase table:
 * CREATE TABLE validation_cache (
 *   id uuid PRIMARY KEY,
 *   cache_key text UNIQUE NOT NULL,
 *   validation jsonb NOT NULL,
 *   created_at timestamp DEFAULT now(),
 *   INDEX idx_cache_key ON validation_cache(cache_key)
 * );
 */

interface CachedValidation {
  cacheKey: string;
  validation: OllamaValidation;
  cachedAt: Date;
}

// In-memory cache for mock implementation
const validationCache = new Map<string, CachedValidation>();

/**
 * Generates a unique cache key for river/conditions/season combination
 */
export function generateCacheKey(
  riverId: string,
  season: string,
  flowStatus: string,
  weatherPattern: string
): string {
  // Create a deterministic key based on conditions
  return `${riverId}-${season}-${flowStatus}-${weatherPattern}`.toLowerCase();
}

/**
 * Gets cached validation if it exists
 */
export async function getCachedValidation(
  cacheKey: string
): Promise<OllamaValidation | null> {
  // In production, this would be:
  // const { data } = await supabase
  //   .from('validation_cache')
  //   .select('validation')
  //   .eq('cache_key', cacheKey)
  //   .single();
  
  const cached = validationCache.get(cacheKey);
  
  if (cached) {
    console.log(`✓ Using cached validation for ${cacheKey}`);
    return cached.validation;
  }
  
  return null;
}

/**
 * Stores validation result in cache
 */
export async function setCachedValidation(
  cacheKey: string,
  validation: OllamaValidation
): Promise<void> {
  // In production, this would be:
  // await supabase
  //   .from('validation_cache')
  //   .upsert({ cache_key: cacheKey, validation });
  
  validationCache.set(cacheKey, {
    cacheKey,
    validation,
    cachedAt: new Date()
  });
  
  console.log(`✓ Cached validation for ${cacheKey}`);
}

/**
 * Checks if validation exists for given conditions
 */
export async function hasValidation(cacheKey: string): Promise<boolean> {
  return validationCache.has(cacheKey);
}

/**
 * Gets weather pattern category for caching
 * Groups similar weather conditions together
 */
export function getWeatherPattern(
  temperature: number,
  cloudCover: number,
  pressure: number
): string {
  const tempCategory = temperature < 50 ? 'cold' : temperature < 65 ? 'moderate' : 'warm';
  const cloudCategory = cloudCover < 30 ? 'clear' : cloudCover < 70 ? 'partly-cloudy' : 'overcast';
  const pressureCategory = pressure < 29.8 ? 'low' : pressure < 30.2 ? 'normal' : 'high';
  
  return `${tempCategory}-${cloudCategory}-${pressureCategory}`;
}

/**
 * Gets season from month
 */
export function getSeason(month: number): string {
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'fall';
  return 'winter';
}

/**
 * Clears the entire cache (useful for testing)
 */
export function clearValidationCache(): void {
  validationCache.clear();
  console.log('✓ Validation cache cleared');
}

/**
 * Gets cache statistics
 */
export function getCacheStats() {
  return {
    size: validationCache.size,
    keys: Array.from(validationCache.keys())
  };
}
