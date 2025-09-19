'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Car } from '@/types/car';
import { Users, Fuel, Cog, MapPin, Star } from 'lucide-react';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={car.image}
          alt={car.name}
          width={400}
          height={300}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            car.category === 'luxury' ? 'bg-yellow-100 text-yellow-800' :
            car.category === 'sport' ? 'bg-red-100 text-red-800' :
            car.category === 'suv' ? 'bg-green-100 text-green-800' :
            car.category === 'compact' ? 'bg-blue-100 text-blue-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {car.category === 'luxury' ? 'Luxe' :
             car.category === 'sport' ? 'Sport' :
             car.category === 'suv' ? 'SUV' :
             car.category === 'compact' ? 'Compacte' :
             'Économique'}
          </span>
        </div>
        {!car.available && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold">Non disponible</span>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-1">{car.name}</h3>
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="h-4 w-4 mr-1" />
              {car.location}
            </div>
          </div>
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-600 ml-1">4.8</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            {car.specifications.seats} places
          </div>
          <div className="flex items-center">
            <Cog className="h-4 w-4 mr-1" />
            {car.specifications.transmission.includes('Automatique') ? 'Auto' : 'Manuel'}
          </div>
          <div className="flex items-center">
            <Fuel className="h-4 w-4 mr-1" />
            {car.specifications.fuel}
          </div>
        </div>

        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-gray-600">À partir de</p>
              <p className="text-2xl font-bold text-blue-600">
                {car.price.rent.daily.toLocaleString()} FCFA<span className="text-sm font-normal">/jour</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Prix dachat</p>
              <p className="text-lg font-semibold text-gray-900">
                {car.price.buy.toLocaleString()} FCFA
              </p>
            </div>
          </div>

          <Link
            href={`/cars/${car.id}`}
            className="block w-full bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Voir les détails
          </Link>
        </div>
      </div>
    </div>
  );
}