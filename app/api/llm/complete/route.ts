// File: app/api/llm/complete/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs';
import { z } from 'zod';
import { generateCompletion } from '@/lib/llm';
import { ratelimit } from '@/lib/ratelimit';

// Input validation schema
const completionSchema = z.object({
  prompt: z.string().min(1).max(2000),
  system: z.string().optional(),
  temperature: z.number().min(0).max(2).optional().default(0.7),
  maxTokens: z.number().min(1).max(4000).optional().default(1000),
  model: z.string().optional().default('gpt-4-turbo-preview'),
});

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Rate limiting (if Redis is configured)
    if (process.env.UPSTASH_REDIS_REST_URL) {
      const { success } = await ratelimit.limit(userId);
      if (!success) {
        return NextResponse.json(
          { error: 'Rate limit exceeded' },
          { status: 429 }
        );
      }
    }

    // Parse and validate request body
    const body = await request.json();
    const validatedInput = completionSchema.parse(body);

    // Generate completion using LLM
    const completion = await generateCompletion({
      prompt: validatedInput.prompt,
      system: validatedInput.system,
      temperature: validatedInput.temperature,
      maxTokens: validatedInput.maxTokens,
      model: validatedInput.model,
      userId,
    });

    return NextResponse.json({
      completion: completion.text,
      usage: completion.usage,
      model: completion.model,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('LLM completion error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      );
    }

    if (error instanceof Error) {
      // Don't expose internal errors to client
      return NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Unknown error occurred' },
      { status: 500 }
    );
  }
}

// GET endpoint for testing
export async function GET() {
  return NextResponse.json({
    status: 'LLM API is running',
    models: ['gpt-4-turbo-preview', 'gpt-3.5-turbo'],
    maxTokens: 4000,
    rateLimit: '10 requests per minute per user',
  });
}
