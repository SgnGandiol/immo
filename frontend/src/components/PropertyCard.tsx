import { Link } from 'react-router-dom';

interface PropertyCardProps {
  property: any;
  primaryColor: string;
}

export default function PropertyCard({ property, primaryColor }: PropertyCardProps) {
  return (
    <Link to={`/property/${property.id}`}>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
        {/* Image */}
        <div className="relative h-48 bg-gray-200">
          {property.media && property.media.length > 0 ? (
            <img
              src={property.media[0].url}
              alt={property.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No image
            </div>
          )}
          <div
            className="absolute top-4 right-4 text-white px-3 py-1 rounded-full text-sm font-semibold"
            style={{ backgroundColor: primaryColor }}
          >
            {property.type}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
            {property.title}
          </h3>

          <p className="text-gray-600 text-sm mb-4">
            {property.address}, {property.city}
          </p>

          <div className="flex justify-between items-center mb-4">
            <div className="text-2xl font-bold" style={{ color: primaryColor }}>
              {property.price.toLocaleString()} {property.currency}
            </div>
          </div>

          <div className="flex justify-between text-gray-600 text-sm mb-4">
            {property.bedrooms && (
              <span>🛏️ {property.bedrooms} beds</span>
            )}
            {property.bathrooms && (
              <span>🚿 {property.bathrooms} baths</span>
            )}
          </div>

          <button
            style={{ backgroundColor: primaryColor }}
            className="w-full text-white py-2 rounded-lg hover:opacity-90 transition font-semibold"
          >
            View Details
          </button>
        </div>
      </div>
    </Link>
  );
}
