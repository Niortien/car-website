import Image from 'next/image';
import { promotions } from '@/lib/data';
import { Tag, Calendar, CheckCircle } from 'lucide-react';

export default function PromotionsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Nos Promotions Exceptionnelles
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Profitez de nos offres spéciales pour économiser sur vos locations et achats de véhicules
          </p>
        </div>

        {/* Current Promotions */}
        <div className="space-y-8">
          {promotions.map((promo, index) => (
            <div key={promo.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className={`grid grid-cols-1 lg:grid-cols-2 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Image */}
                <div className={`relative h-64 lg:h-full ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <Image
                    src={promo.image}
                    alt={promo.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-500 text-white px-4 py-2 rounded-full text-lg font-bold shadow-lg">
                      {promo.discount}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-8 lg:p-12 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="flex items-center mb-4">
                    <Tag className="h-6 w-6 text-orange-600 mr-2" />
                    <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
                      {promo.title}
                    </h2>
                  </div>

                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {promo.description}
                  </p>

                  {/* Validity */}
                  <div className="flex items-center bg-blue-50 rounded-lg p-4 mb-6">
                    <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                    <span className="text-blue-900 font-medium">
                      Valable jusqu&pos;au {promo.validUntil}
                    </span>
                  </div>

                  {/* Terms */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Conditions d&apos;utilisation :
                    </h3>
                    <ul className="space-y-2">
                      {promo.terms.map((term, termIndex) => (
                        <li key={termIndex} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{term}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <a
                    href={`https://wa.me/22575543060?text=${encodeURIComponent(`Bonjour, je suis intéressé(e) par l'offre "${promo.title}". Pouvez-vous me donner plus de détails ?`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-orange-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-orange-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    <Tag className="h-5 w-5 mr-2" />
                    Profiter de cette offre
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-orange-600 rounded-xl p-8 mt-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Ne manquez aucune promotion !
          </h2>
          <p className="text-xl mb-6 opacity-90">
            Contactez-nous pour être informé de toutes nos offres spéciales
          </p>
          <a
            href="https://wa.me/22575543060?text=Bonjour, je souhaite être informé de vos promotions."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
          >
            Nous contacter sur WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}