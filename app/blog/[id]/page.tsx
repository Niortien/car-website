import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import { Calendar, Clock, User, ArrowLeft, Share2 } from 'lucide-react';

interface BlogPostPageProps {
  params: {
    id: string;
  };
}

// ✅ Fonction obligatoire pour `output: export`
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id.toString(), // si id est numérique, on force en string
  }));
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.id.toString() === params.id);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link
          href="/blog"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200 mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour au blog
        </Link>

        {/* Article Header */}
        <article className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="relative h-64 md:h-96">
            <Image
              src={post.image}
              alt={post.title}
              width={800}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8 md:p-12">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta Information */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-6 mb-8">
              <div className="flex items-center text-sm text-gray-500">
                <div className="flex items-center mr-6">
                  <User className="h-4 w-4 mr-2" />
                  <span className="font-medium">{post.author}</span>
                </div>
                <div className="flex items-center mr-6">
                  <Calendar className="h-4 w-4 mr-2" />
                  {new Date(post.date).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  {post.readTime}
                </div>
              </div>
              <button className="flex items-center text-gray-500 hover:text-blue-600 transition-colors duration-200">
                <Share2 className="h-4 w-4 mr-2" />
                Partager
              </button>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {post.excerpt}
              </p>

              <div className="text-gray-700 leading-relaxed space-y-6">
                <p>
                  L&apos;achat d&apos;une première voiture représente un moment important dans
                  la vie. C&apos;est souvent synonyme d&apos;indépendance et de liberté, mais
                  c&apos;est aussi un investissement conséquent qui mérite réflexion. Au
                  Sénégal, le marché automobile offre de nombreuses possibilités, des
                  véhicules d&apos;occasion aux modèles neufs, en passant par les différentes
                  gammes et marques disponibles.
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  Définir son budget
                </h2>

                <p>
                  La première étape consiste à établir un budget réaliste. Il faut prendre
                  en compte non seulement le prix d&apos;achat, mais aussi les frais annexes
                  : assurance, carte grise, contrôle technique, et bien sûr l&apos;entretien
                  régulier. En général, il est conseillé de ne pas consacrer plus de 20% de
                  ses revenus mensuels aux frais liés au véhicule.
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  Choisir entre neuf et occasion
                </h2>

                <p>
                  Le marché de l&apos;occasion au Sénégal est très dynamique et offre
                  d&apos;excellentes opportunités. Un véhicule d&apos;occasion permet
                  d&apos;acquérir un modèle plus récent ou mieux équipé pour le même budget
                  qu&apos;un véhicule neuf d&apos;entrée de gamme. Cependant, l&apos;achat
                  d&apos;un véhicule neuf offre la tranquillité d&apos;esprit avec la
                  garantie constructeur et l&apos;historique connu du véhicule.
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  Les critères de choix essentiels
                </h2>

                <ul className="list-disc list-inside space-y-2 mb-6">
                  <li>
                    <strong>L&apos;usage prévu :</strong> ville, autoroute, trajets courts
                    ou longs
                  </li>
                  <li>
                    <strong>Le nombre de places :</strong> selon la taille de votre famille
                  </li>
                  <li>
                    <strong>La consommation :</strong> un critère important avec le prix du
                    carburant
                  </li>
                  <li>
                    <strong>La fiabilité :</strong> privilégiez les marques reconnues pour
                    leur robustesse
                  </li>
                  <li>
                    <strong>La disponibilité des pièces :</strong> assurez-vous que
                    l&apos;entretien sera facile
                  </li>
                </ul>

                <p>
                  N&apos;hésitez pas à faire appel à un professionnel pour l&apos;inspection
                  d&apos;un véhicule d&apos;occasion, et prenez le temps de comparer
                  plusieurs offres avant de faire votre choix définitif.
                </p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-blue-50 rounded-lg p-6 mt-12">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Besoin de conseils pour votre achat ?
              </h3>
              <p className="text-gray-600 mb-4">
                Notre équipe d&apos;experts est là pour vous accompagner dans le choix de
                votre véhicule.
              </p>
              <a
                href="https://wa.me/221771234567?text=Bonjour, j'aimerais des conseils pour l'achat de ma première voiture."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                Nous contacter sur WhatsApp
              </a>
            </div>
          </div>
        </article>

        {/* Related Articles */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Articles similaires
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts
              .filter((p) => p.id.toString() !== post.id.toString())
              .slice(0, 2)
              .map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  href={`/blog/${relatedPost.id}`}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="relative h-32">
                    <Image
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      width={300}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
