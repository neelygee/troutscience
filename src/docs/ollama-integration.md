# Ollama Integration Guide

## Overview

This document explains how to integrate Ollama (local LLM) with the Trout Science app for AI-powered recommendation validation.

## Current Implementation (Mock)

The app currently uses a mock Ollama service (`/services/ollamaService.ts`) that simulates LLM responses. This allows you to see exactly how the feature works before connecting to a real Ollama instance.

## Production Integration Options

### Option 1: Direct Frontend Connection (Simplest)

If running Ollama locally on the same machine as the user:

```typescript
// Update /services/ollamaService.ts
export async function validateRecommendations(
  context: ValidationContext
): Promise<OllamaValidation> {
  const prompt = generateOllamaPrompt(context);
  
  try {
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'llama2', // or 'mistral', 'codellama', etc.
        prompt: prompt,
        stream: false,
        options: {
          temperature: 0.7,
          top_p: 0.9
        }
      })
    });

    const data = await response.json();
    return parseOllamaResponse(data.response);
  } catch (error) {
    console.error('Ollama connection failed:', error);
    throw error;
  }
}
```

**Requirements:**
- Ollama installed and running locally
- CORS enabled on Ollama (use `OLLAMA_ORIGINS=*` environment variable)
- Model downloaded (`ollama pull llama2`)

### Option 2: Supabase Edge Function (Recommended)

For production deployments, use Supabase Edge Functions to connect to Ollama:

```typescript
// Supabase Edge Function: functions/validate-recommendations/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

serve(async (req) => {
  const { context } = await req.json()
  
  // Connect to Ollama instance (could be on same server or remote)
  const response = await fetch('http://your-ollama-server:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'llama2',
      prompt: generatePrompt(context),
      stream: false
    })
  })

  const data = await response.json()
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' }
  })
})
```

Then update the frontend:

```typescript
// /services/ollamaService.ts
export async function validateRecommendations(
  context: ValidationContext
): Promise<OllamaValidation> {
  const response = await fetch('YOUR_SUPABASE_FUNCTION_URL', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
    },
    body: JSON.stringify({ context })
  });

  const data = await response.json();
  return parseOllamaResponse(data);
}
```

## Recommended Models

### For Fly Fishing Expertise:
1. **llama2** (7B or 13B) - Good general knowledge, balanced performance
2. **mistral** (7B) - Fast and accurate, great for concise responses
3. **llama3** - Latest version with improved reasoning

### Model Selection:
```bash
# Install Ollama
curl https://ollama.ai/install.sh | sh

# Pull a model
ollama pull llama2

# Or for better performance (requires more RAM)
ollama pull llama2:13b

# Run Ollama with CORS enabled
OLLAMA_ORIGINS=* ollama serve
```

## Prompt Engineering Tips

The current prompt template is in `generateOllamaPrompt()`. To improve results:

1. **Be specific about expertise**: "You are an expert fly fishing guide with 20 years experience in Washington State rivers..."

2. **Provide structured context**: Current implementation already includes weather, insects, and recommendations in organized format

3. **Request structured output**: Ask for numbered lists, bullet points, or JSON for easier parsing

4. **Set constraints**: "Keep response under 200 words" or "Provide exactly 3 insights"

5. **Use few-shot examples**: Include example validations in the prompt for better consistency

## Response Parsing

The mock service shows the expected response structure:

```typescript
interface OllamaValidation {
  confidence: number;        // 0-100 overall confidence score
  insights: string[];        // Key observations about conditions
  suggestions: string[];     // Tactical recommendations
  validated: boolean;        // Overall validation status
  timestamp: Date;
}
```

When integrating real Ollama, you'll need to parse the LLM's text response into this structure.

## Performance Considerations

1. **Caching**: Cache validations for same conditions to avoid redundant API calls
2. **Debouncing**: Wait 1-2 seconds after condition changes before re-validating
3. **Model size**: 7B models are faster, 13B+ models are more accurate
4. **Quantization**: Use quantized models (Q4, Q5) for better performance on consumer hardware

## Security Notes

- Never expose Ollama directly to the internet without authentication
- Use Supabase Edge Functions or similar backend proxy for production
- Sanitize user inputs before sending to LLM
- Rate limit API calls to prevent abuse
- Monitor token usage and response times

## Testing

Current mock implementation allows you to:
1. Test UI/UX flow without Ollama installed
2. Verify response parsing logic
3. Develop prompt templates
4. Measure expected API latency with simulated delays

Replace mock with real integration when ready.
