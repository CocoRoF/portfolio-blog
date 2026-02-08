import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { Calendar, Tag, ArrowLeft, Plus } from "lucide-react";

export const dynamic = 'force-dynamic';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-sm z-50 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            HaRyeom Jang
          </span>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <Link href="/blog" className="text-blue-400">Blog</Link>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4">
                <ArrowLeft size={20} />
                Back to Home
              </Link>
              <h1 className="text-4xl font-bold">Blog</h1>
              <p className="text-gray-400 mt-2">Thoughts, learnings, and explorations</p>
            </div>
            <Link
              href="/blog/new"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
            >
              <Plus size={20} />
              New Post
            </Link>
          </div>

          {/* Posts List */}
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg mb-4">No posts yet.</p>
              <Link
                href="/blog/new"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
              >
                <Plus size={20} />
                Create your first post
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-blue-500 transition-all hover:-translate-y-1"
                >
                  <h2 className="text-xl font-semibold mb-2 hover:text-blue-400 transition-colors">
                    {post.title}
                  </h2>
                  {post.description && (
                    <p className="text-gray-400 mb-4">{post.description}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {post.date}
                    </span>
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex items-center gap-2">
                        <Tag size={14} />
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-gray-700 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
