import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import Link from 'next/link';
import { CalendarDays, User } from 'lucide-react';

// Sample blog posts for demonstration
const samplePosts = [
  {
    id: '1',
    title: 'Getting Started with Next.js 14',
    excerpt: 'Learn how to build modern web applications with Next.js 14, App Router, and React Server Components.',
    slug: 'getting-started-nextjs-14',
    publishedAt: '2024-01-15',
    author: 'John Doe',
    readTime: '5 min read',
  },
  {
    id: '2',
    title: 'Building Scalable APIs with TypeScript',
    excerpt: 'Best practices for creating type-safe, maintainable APIs using TypeScript and modern frameworks.',
    slug: 'scalable-apis-typescript',
    publishedAt: '2024-01-10',
    author: 'Jane Smith',
    readTime: '8 min read',
  },
  {
    id: '3',
    title: 'Advanced React Patterns in 2024',
    excerpt: 'Explore advanced React patterns including render props, higher-order components, and custom hooks.',
    slug: 'advanced-react-patterns-2024',
    publishedAt: '2024-01-05',
    author: 'Mike Johnson',
    readTime: '12 min read',
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <Header />
      
      <div className="container py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Blog
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Insights, tutorials, and updates from our team. Stay up to date with
            the latest in web development and technology.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {samplePosts.map((post) => (
            <Card key={post.id} className="h-full hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <CardTitle className="text-xl line-clamp-2">
                  {post.title}
                </CardTitle>
                <CardDescription className="line-clamp-3">
                  {post.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center text-sm text-muted-foreground space-x-4">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {post.author}
                  </div>
                  <div className="flex items-center">
                    <CalendarDays className="h-4 w-4 mr-1" />
                    {new Date(post.publishedAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {post.readTime}
                </div>
                <Button asChild className="w-full">
                  <Link href={`/blog/${post.slug}`}>
                    Read More
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Posts
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
