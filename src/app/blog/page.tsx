//src/app/(blog)/page.tsx
import { getSortedPostsMeta } from '@/lib/posts';
import PostList from '@/components/blog/PostList';

export default function BlogPage() {
  const posts = getSortedPostsMeta();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog Overview</h1>
          <p className="text-xl text-gray-600">
            Welcome to our blog. Discover the latest articles and tutorials.
          </p>
        </div>
        
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No blog posts yet. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Blog Overview',
  description: 'Discover our latest articles and tutorials',
};