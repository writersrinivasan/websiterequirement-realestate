import { OpenAI } from 'openai';

interface CompletionParams {
  prompt: string;
  system?: string;
  temperature?: number;
  maxTokens?: number;
  model?: string;
  userId: string;
}

interface CompletionResponse {
  text: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  model: string;
}

// Initialize OpenAI client lazily
let openaiClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openaiClient) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY environment variable is required');
    }
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openaiClient;
}

// Rate limiting and security
const MAX_PROMPT_LENGTH = 2000;
const MAX_COMPLETION_TOKENS = 4000;
const ALLOWED_MODELS = [
  'gpt-4-turbo-preview',
  'gpt-3.5-turbo',
  'gpt-4',
  'gpt-4-1106-preview',
];

/**
 * Generate completion using OpenAI API
 * Includes safety checks and input sanitization
 */
export async function generateCompletion(
  params: CompletionParams
): Promise<CompletionResponse> {
  // Input validation
  if (!params.prompt || params.prompt.length > MAX_PROMPT_LENGTH) {
    throw new Error('Invalid prompt length');
  }

  if (params.maxTokens && params.maxTokens > MAX_COMPLETION_TOKENS) {
    throw new Error('Max tokens exceeds limit');
  }

  if (params.model && !ALLOWED_MODELS.includes(params.model)) {
    throw new Error('Model not allowed');
  }

  // Sanitize input (basic example - extend as needed)
  const sanitizedPrompt = sanitizeInput(params.prompt);
  const sanitizedSystem = params.system ? sanitizeInput(params.system) : undefined;

  try {
    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
      model: params.model || 'gpt-4-turbo-preview',
      messages: [
        ...(sanitizedSystem ? [{ role: 'system' as const, content: sanitizedSystem }] : []),
        { role: 'user' as const, content: sanitizedPrompt },
      ],
      temperature: params.temperature || 0.7,
      max_tokens: params.maxTokens || 1000,
      user: params.userId, // For OpenAI's safety monitoring
    });

    const choice = completion.choices[0];
    if (!choice || !choice.message.content) {
      throw new Error('No completion generated');
    }

    return {
      text: choice.message.content,
      usage: {
        promptTokens: completion.usage?.prompt_tokens || 0,
        completionTokens: completion.usage?.completion_tokens || 0,
        totalTokens: completion.usage?.total_tokens || 0,
      },
      model: completion.model,
    };
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error('Failed to generate completion');
  }
}

/**
 * Basic input sanitization
 * In production, implement more robust sanitization
 */
function sanitizeInput(input: string): string {
  // Remove potential injection attempts
  return input
    .replace(/[<>]/g, '') // Remove angle brackets
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/data:/gi, '') // Remove data: protocol
    .trim();
}

/**
 * Predefined prompt templates for common use cases
 */
export const promptTemplates = {
  contentGenerator: {
    system: 'You are a professional content writer. Create high-quality, engaging content based on the user\'s requirements.',
    examples: [
      'Write a blog post about sustainable technology trends',
      'Create a product description for an eco-friendly smartphone case',
    ],
  },
  
  seoMetaGenerator: {
    system: 'You are an SEO expert. Generate optimized meta titles and descriptions that are compelling and follow SEO best practices.',
    examples: [
      'Generate meta tags for a blog post about Next.js performance optimization',
      'Create SEO meta for a landing page selling project management software',
    ],
  },
  
  supportBot: {
    system: 'You are a helpful customer support assistant. Provide clear, friendly, and accurate responses to customer inquiries.',
    examples: [
      'Customer is asking about refund policy',
      'User needs help with password reset',
    ],
  },
  
  codeReviewer: {
    system: 'You are a senior software engineer conducting code reviews. Provide constructive feedback on code quality, security, and best practices.',
    examples: [
      'Review this React component for performance issues',
      'Check this API endpoint for security vulnerabilities',
    ],
  },
} as const;

/**
 * Apply prompt template
 */
export function applyTemplate(
  templateName: keyof typeof promptTemplates,
  userPrompt: string
): { system: string; prompt: string } {
  const template = promptTemplates[templateName];
  return {
    system: template.system,
    prompt: userPrompt,
  };
}
