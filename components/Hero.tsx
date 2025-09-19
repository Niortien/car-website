import Link from 'next/link';
import { Search, Car, Shield, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <div 
        className="h-screen bg-cover bg-center relative"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg)'
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Trouvez Votre
              <span className="text-blue-400 block">Voiture Idéale</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
              Location et vente de véhicules de qualité au Sénégal. 
              Des prix compétitifs et un service exceptionnel.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/cars"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center"
              >
                <Search className="h-5 w-5 mr-2" />
                Découvrir nos véhicules
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors duration-300"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pourquoi Choisir AutoLocation ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Nous vous offrons bien plus qu'une simple location de voiture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-700 transition-colors duration-300">
                <Car className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Flotte Moderne
              </h3>
              <p className="text-gray-600">
                Des véhicules récents, bien entretenus et régulièrement contrôlés pour votre sécurité.
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-700 transition-colors duration-300">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Assurance Complète
              </h3>
              <p className="text-gray-600">
                Tous nos véhicules sont couverts par une assurance complète pour votre tranquillité.
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-700 transition-colors duration-300">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Service 24/7
              </h3>
              <p className="text-gray-600">
                Une assistance disponible 24h/24 et 7j/7 pour répondre à tous vos besoins.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}