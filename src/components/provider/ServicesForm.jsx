import { useForm } from 'react-hook-form';

export default function ServicesForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log('Services data:', data);
    // Handle form submission
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-6">Services Offered</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Service Categories */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Service Categories</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {['Cleaning', 'Repair', 'Maintenance', 'Installation', 'Consultation', 'Other'].map((category) => (
              <div key={category} className="flex items-center">
                <input
                  {...register('categories')}
                  id={`category-${category.toLowerCase()}`}
                  type="checkbox"
                  value={category}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor={`category-${category.toLowerCase()}`} className="ml-2 block text-sm text-gray-700">
                  {category}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Service Details */}
        <div>
          <label htmlFor="serviceDetails" className="block text-sm font-medium text-gray-700">
            Service Details
          </label>
          <textarea
            {...register('serviceDetails', { 
              required: 'Service details are required',
              minLength: {
                value: 30,
                message: 'Please provide more details (at least 30 characters)'
              }
            })}
            id="serviceDetails"
            rows={4}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="Describe the services you offer in detail..."
          />
          {errors.serviceDetails && (
            <p className="mt-1 text-sm text-red-600">{errors.serviceDetails.message}</p>
          )}
        </div>

        {/* Pricing Information */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="hourlyRate" className="block text-sm font-medium text-gray-700">
              Hourly Rate ($)
            </label>
            <input
              {...register('hourlyRate', { 
                required: 'Hourly rate is required',
                min: {
                  value: 0,
                  message: 'Rate must be positive'
                }
              })}
              id="hourlyRate"
              type="number"
              step="0.01"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
            {errors.hourlyRate && (
              <p className="mt-1 text-sm text-red-600">{errors.hourlyRate.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="availability" className="block text-sm font-medium text-gray-700">
              Availability
            </label>
            <select
              {...register('availability', { required: 'Availability is required' })}
              id="availability"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">Select availability</option>
              <option value="weekdays">Weekdays Only</option>
              <option value="weekends">Weekends Only</option>
              <option value="both">Both Weekdays and Weekends</option>
              <option value="flexible">Flexible Schedule</option>
            </select>
            {errors.availability && (
              <p className="mt-1 text-sm text-red-600">{errors.availability.message}</p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Save Services
          </button>
        </div>
      </form>
    </div>
  );
}