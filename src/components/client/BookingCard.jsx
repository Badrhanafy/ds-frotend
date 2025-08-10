import { format } from 'date-fns';

export default function BookingCard({ booking }) {
  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium text-gray-900">{booking.service.name}</h3>
          <p className="text-sm text-gray-500">Provider: {booking.provider.business_name}</p>
        </div>
        <span className={`px-2 py-1 text-xs rounded-full ${
          booking.status === 'completed' ? 'bg-green-100 text-green-800' :
          booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
          'bg-blue-100 text-blue-800'
        }`}>
          {booking.status}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-500">Date</p>
          <p>{format(new Date(booking.booking_date), 'PPP')}</p>
        </div>
        <div>
          <p className="text-gray-500">Time</p>
          <p>{booking.booking_time}</p>
        </div>
        <div>
          <p className="text-gray-500">Total</p>
          <p>${booking.total_price.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-gray-500">Payment Status</p>
          <p className={booking.payment_status === 'paid' ? 'text-green-600' : 'text-yellow-600'}>
            {booking.payment_status}
          </p>
        </div>
      </div>

      <div className="mt-4 flex space-x-2">
        {booking.status === 'pending' && (
          <button className="text-sm text-red-600 hover:text-red-800">
            Cancel Booking
          </button>
        )}
        <button className="text-sm text-blue-600 hover:text-blue-800">
          View Details
        </button>
      </div>
    </div>
  );
}