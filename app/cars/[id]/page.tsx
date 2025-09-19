import { notFound } from "next/navigation";
import Image from "next/image";
import { cars } from "@/lib/data";
import { 
  Users, 
  Fuel, 
  Cog, 
  MapPin, 
  Calendar,
  Palette,
  DoorOpen,
  Gauge,
  CheckCircle,
  MessageCircle,
  ShoppingCart,
  Star
} from "lucide-react";

interface CarDetailPageProps {
  params: {
    id: string;
  };
}

// ✅ Obligatoire avec "output: export"
export function generateStaticParams() {
  return cars.map((car) => ({
    id: car.id,
  }));
}

export default function CarDetailPage({ params }: CarDetailPageProps) {
  const car = cars.find((c) => c.id === params.id);

  if (!car) {
    notFound();
  }

  const whatsappMessage = `Bonjour, je suis intéressé(e) par la ${car.name} (${car.year}). Pourriez-vous me donner plus d'informations ?`;
  const whatsappUrl = `https://wa.me/22575543060?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Main Image */}
            <div className="relative h-96 lg:h-full">
              <Image
                src={car.image}
                alt={car.name}
                width={800}
                height={600}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span
                  className={`px-3 py-2 rounded-full text-sm font-semibold ${
                    car.category === "luxury"
                      ? "bg-yellow-100 text-yellow-800"
                      : car.category === "sport"
                      ? "bg-red-100 text-red-800"
                      : car.category === "suv"
                      ? "bg-green-100 text-green-800"
                      : car.category === "compact"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {car.category === "luxury"
                    ? "Luxe"
                    : car.category === "sport"
                    ? "Sport"
                    : car.category === "suv"
                    ? "SUV"
                    : car.category === "compact"
                    ? "Compacte"
                    : "Économique"}
                </span>
              </div>
              <div className="absolute bottom-4 right-4 flex items-center bg-black bg-opacity-70 text-white px-3 py-2 rounded-full">
                <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                <span className="font-semibold">4.8</span>
                <span className="text-sm ml-1">(24 avis)</span>
              </div>
            </div>

            {/* Car Details */}
            <div className="p-8">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {car.name}
                </h1>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="h-5 w-5 mr-2" />
                  {car.location}
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {car.description}
                </p>
              </div>

              {/* Pricing */}
              <div className="bg-blue-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Tarifs
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Location</h4>
                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="font-semibold">
                          {car.price.rent.daily.toLocaleString()} FCFA
                        </span>{" "}
                        / jour
                      </p>
                      {/* <p>
                        <span className="font-semibold">
                          {car.price.rent.weekly.toLocaleString()} FCFA
                        </span>{" "}
                        / semaine
                      </p> */}
                      {/* <p>
                        <span className="font-semibold">
                          {car.price.rent.monthly.toLocaleString()} FCFA
                        </span>{" "}
                        / mois
                      </p> */}
                    </div>
                  </div>
                  {/* <div>
                    <h4 className="font-medium text-gray-900 mb-2">Achat</h4>
                    <p className="text-2xl font-bold text-blue-600">
                      {car.price.buy.toLocaleString()} FCFA
                    </p>
                  </div> */}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Louer via WhatsApp
                </a>
                
              </div>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Galerie Photos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {car.gallery.map((image, index) => (
              <div
                key={index}
                className="relative h-64 rounded-lg overflow-hidden"
              >
                <Image
                  src={image}
                  alt={`${car.name} - Image ${index + 1}`}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Specifications */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Spécifications Techniques
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* <div className="flex items-center">
              <Cog className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Moteur</p>
                <p className="font-semibold">{car.specifications.engine}</p>
              </div>
            </div> */}
            <div className="flex items-center">
              <Gauge className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Transmission</p>
                <p className="font-semibold">
                  {car.specifications.transmission}
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <Fuel className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Carburant</p>
                <p className="font-semibold">{car.specifications.fuel}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Users className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Places</p>
                <p className="font-semibold">
                  {car.specifications.seats} places
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <DoorOpen className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Portes</p>
                <p className="font-semibold">
                  {car.specifications.doors} portes
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <Gauge className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Consommation</p>
                <p className="font-semibold">{car.specifications.mileage}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Palette className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Couleur</p>
                <p className="font-semibold">{car.specifications.color}</p>
              </div>
            </div>
            <div className="flex items-center">
              <Calendar className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Année</p>
                <p className="font-semibold">{car.year}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Équipements Inclus
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {car.features.map((feature, index) => (
              <div key={index} className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
