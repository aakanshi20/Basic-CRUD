export default function MedicineCard({ medicine }) {
  return (
    <div className="max-w-sm bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300">
      <img
        src={medicine?.medicine_image}
        alt={medicine.medicine_name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-semibold text-gray-800 mb-1">
          {medicine.medicine_name}
        </h2>
        <p className="text-gray-600 text-sm mb-3">
          {medicine.medicine_description || "No description available."}
        </p>

        <div className="flex justify-between items-center mb-3">
          <span className="text-lg font-bold text-green-600">
            ₹{medicine.medicine_price}
          </span>
          <span
            className={`text-sm px-3 py-1 rounded-full ${
              medicine.medicine_quantity > 0
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {medicine.medicine_quantity > 0
              ? `In Stock (${medicine.medicine_quantity})`
              : "Out of Stock"}
          </span>
        </div>

        <div className="flex justify-end">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition">
            View Details
          </button>
        </div>
      </div>
    </div>
   
  );
}
