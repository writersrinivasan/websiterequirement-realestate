// Simplified rate limiting for development
export const ratelimit = {
  limit: async (userId: string) => {
    // In development, always allow requests
    // In production, implement proper rate limiting with Redis
    console.log(`Rate limit check for user: ${userId}`);
    return { success: true };
  },
};
