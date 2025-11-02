// File: lib/validations.ts
import { z } from 'zod';

// User schemas
export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  role: z.enum(['user', 'admin']).default('user'),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Blog post schemas
export const blogPostSchema = z.object({
  id: z.string(),
  title: z.string().min(1).max(200),
  slug: z.string().min(1),
  content: z.string().min(1),
  excerpt: z.string().max(300).optional(),
  published: z.boolean().default(false),
  publishedAt: z.date().optional(),
  authorId: z.string(),
  tags: z.array(z.string()).default([]),
  featuredImage: z.string().url().optional(),
  seoTitle: z.string().max(60).optional(),
  seoDescription: z.string().max(160).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createBlogPostSchema = blogPostSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  authorId: true,
});

export const updateBlogPostSchema = createBlogPostSchema.partial();

// Contact form schema
export const contactFormSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(5).max(200),
  message: z.string().min(10).max(1000),
});

// Newsletter subscription schema
export const newsletterSchema = z.object({
  email: z.string().email(),
});

// Media upload schema
export const mediaUploadSchema = z.object({
  filename: z.string(),
  contentType: z.string(),
  size: z.number().max(10 * 1024 * 1024), // 10MB max
  alt: z.string().optional(),
  caption: z.string().optional(),
});

// LLM completion schema
export const llmCompletionSchema = z.object({
  prompt: z.string().min(1).max(2000),
  system: z.string().max(500).optional(),
  temperature: z.number().min(0).max(2).optional(),
  maxTokens: z.number().min(1).max(4000).optional(),
  model: z.enum([
    'gpt-4-turbo-preview',
    'gpt-3.5-turbo',
    'gpt-4',
    'gpt-4-1106-preview',
  ]).optional(),
});

// Search and filter schemas
export const searchSchema = z.object({
  query: z.string().min(1).max(100),
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(50).default(10),
  sortBy: z.enum(['createdAt', 'updatedAt', 'title']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export const blogFilterSchema = z.object({
  published: z.boolean().optional(),
  authorId: z.string().optional(),
  tags: z.array(z.string()).optional(),
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
});

// Type exports
export type User = z.infer<typeof userSchema>;
export type BlogPost = z.infer<typeof blogPostSchema>;
export type CreateBlogPost = z.infer<typeof createBlogPostSchema>;
export type UpdateBlogPost = z.infer<typeof updateBlogPostSchema>;
export type ContactForm = z.infer<typeof contactFormSchema>;
export type Newsletter = z.infer<typeof newsletterSchema>;
export type MediaUpload = z.infer<typeof mediaUploadSchema>;
export type LLMCompletion = z.infer<typeof llmCompletionSchema>;
export type SearchParams = z.infer<typeof searchSchema>;
export type BlogFilter = z.infer<typeof blogFilterSchema>;
