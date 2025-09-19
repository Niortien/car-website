import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Blog AutoLocation
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Conseils, guides et actualités du monde automobile au Sénégal
          </p>
        </div>

        {/* Featured Article */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-64 lg:h-full">
              <Image
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                width={600}
                height={400}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Article en vedette
                </span>
              </div>
            </div>
            <div className="p-8 lg:p-12">
              <div className="flex flex-wrap gap-2 mb-4">
                {blogPosts[0].tags.map((tag) => (
                  <span key={tag} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                {blogPosts[0].title}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                {blogPosts[0].excerpt}
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-6">
                <div className="flex items-center mr-6">
                  <User className="h-4 w-4 mr-1" />
                  {blogPosts[0].author}
                </div>
                <div className="flex items-center mr-6">
                  <Calendar className="h-4 w-4 mr-1" />
                  {new Date(blogPosts[0].date).toLocaleDateString('fr-FR')}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {blogPosts[0].readTime}
                </div>
              </div>
              <Link
                href={`/blog/${blogPosts[0].id}`}
                className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-200"
              >
                Lire l'article complet
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>

        {/* Other Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.slice(1).map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-48">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.tags.map((tag) => (
                    <span key={tag} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <div className="flex items-center mr-4">
                      <User className="h-4 w-4 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <Link
                    href={`/blog/${post.id}`}
                    className="text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-200 flex items-center"
                  >
                    Lire plus
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-blue-600 to-orange-600 rounded-xl p-8 mt-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Restez informé de nos derniers articles
          </h2>
          <p className="text-xl mb-6 opacity-90">
            Recevez nos conseils automobiles directement dans votre messagerie
          </p>
          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-r-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
              S'abonner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}