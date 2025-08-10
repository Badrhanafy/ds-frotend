export default function ServiceCard({ service }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-semibold text-gray-900">{service.name}</h3>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {service.category}
          </span>
        </div>
        <p className="mt-1 text-sm text-gray-500">by {service.provider}</p>
        
        <div className="mt-4 flex items-center">
          <div className="flex items-center">
            {[0, 1, 2, 3, 4].map((star) => (
              <svg
                key={star}
                className={`h-5 w-5 flex-shrink-0 ${
                  star < Math.floor(service.rating)
                    ? 'text-yellow-400'
                    : 'text-gray-300'
                }`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z"
                  clipRule="evenodd"
                />
              </svg>
            ))}
          </div>
          <p className="ml-2 text-sm text-gray-600">
            {service.rating} ({Math.floor(Math.random() * 100)} reviews)
          </p>
        </div>
        
        <p className="mt-2 text-gray-600">{service.description}</p>
        
        <div className="mt-4 flex justify-between items-center">
          <span className="text-lg font-bold text-gray-900">{service.price}</span>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}