// src/app/topics/technology/page.tsx
// src/app/topics/technology/page.tsx
"use client";

import Link from "next/link";
import { useState } from "react";

// Mock data for technology posts
const technologyPosts = [
  {
    id: 1,
    title: "Getting Started with Next.js 14",
    excerpt: "Learn the new features and improvements in Next.js 14 and how to upgrade your existing projects.",
    date: "2024-03-15",
    readTime: "8 min read",
    author: "Sarah Chen",
    tags: ["Next.js", "React", "Web Development"],
    image: "/api/placeholder/400/250"
  },
  {
    id: 2,
    title: "Modern CSS Techniques with Tailwind",
    excerpt: "Advanced CSS patterns and techniques using Tailwind CSS to create responsive and accessible designs.",
    date: "2024-03-12",
    readTime: "6 min read",
    author: "Marcus Johnson",
    tags: ["CSS", "Tailwind", "Frontend"],
    image: "/api/placeholder/400/250"
  },
  {
    id: 3,
    title: "TypeScript Best Practices for React",
    excerpt: "Essential TypeScript patterns and practices to improve your React development experience.",
    date: "2024-03-10",
    readTime: "10 min read",
    author: "Emily Rodriguez",
    tags: ["TypeScript", "React", "Programming"],
    image: "/api/placeholder/400/250"
  },
  {
    id: 4,
    title: "Building Scalable API Architecture",
    excerpt: "Design patterns and strategies for building robust and scalable API architectures.",
    date: "2024-03-08",
    readTime: "12 min read",
    author: "Alex Thompson",
    tags: ["API", "Backend", "Architecture"],
    image: "/api/placeholder/400/250"
  },
  {
    id: 5,
    title: "Web Performance Optimization Guide",
    excerpt: "Comprehensive guide to optimizing web performance with modern techniques and tools.",
    date: "2024-03-05",
    readTime: "9 min read",
    author: "David Kim",
    tags: ["Performance", "Web", "Optimization"],
    image: "/api/placeholder/400/250"
  },
  {
    id: 6,
    title: "Introduction to Web3 Development",
    excerpt: "Getting started with Web3 technologies, smart contracts, and decentralized applications.",
    date: "2024-03-03",
    readTime: "11 min read",
    author: "Lisa Wang",
    tags: ["Web3", "Blockchain", "DApps"],
    image: "/api/placeholder/400/250"
  }
];

const relatedTopics = [
  "Web Development",
  "Frontend",
  "Backend",
  "DevOps",
  "Cloud Computing",
  "Mobile Development",
  "AI & ML",
  "Databases"
];

export default function TechnologyPage() {
  const [sortBy, setSortBy] = useState("latest");

  const sortedPosts = [...technologyPosts].sort((a, b) => {
    if (sortBy === "latest") {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    return a.title.localeCompare(b.title);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Navigation */}
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href="/"
          className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          Back to Home
        </Link>
      </nav>

      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-3 py-1 text-sm font-medium mb-4">
            Technology
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Technology Insights & Updates
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Latest articles, tutorials, and news about web development, programming, and technology trends.
          </p>
        </div>

        {/* Sort and Filter */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-2">
            <label id="sort-by-label" htmlFor="sort-by" className="text-sm font-medium text-gray-700 dark:text-gray-300">Sort by:</label>
            <select
              id="sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-1 text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="latest">Latest</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {relatedTopics.slice(0, 4).map((topic) => (
              <Link
                key={topic}
                href={`/topics/${topic.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-700 px-3 py-1 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                #{topic}
              </Link>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {sortedPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-200/70 dark:border-gray-700"
            >
              <div className="h-48 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-b border-gray-200/70 dark:border-gray-700 flex items-center justify-center">
                <div className="text-blue-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 opacity-70"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-snug mb-3">
                  {post.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">By {post.author}</span>
                  <Link
                    href={`/blog/${post.id}`}
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium"
                  >
                    Read more →
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-700 px-2 py-1 text-xs text-gray-700 dark:text-gray-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Related Topics */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200/70 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Explore Related Topics</h2>
          <div className="flex flex-wrap gap-3">
            {relatedTopics.map((topic) => (
              <Link
                key={topic}
                href={`/topics/${topic.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-700 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                #{topic}
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white text-center mt-8">
          <h2 className="text-2xl font-bold mb-4">Stay Updated with Technology</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Get the latest technology news, tutorials, and insights delivered straight to your inbox.
          </p>
          <Link
            href="/subscribe"
            className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            Subscribe to Newsletter
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 ml-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
