export default function MedicineTable({ medicines, onDelete, onEdit }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-200">
      <table className="w-full text-sm text-left text-gray-700">
        <thead className="bg-blue-100 text-gray-800 text-base font-semibold">
          <tr>
            <th className="px-6 py-3 border-b">Image</th>
            <th className="px-6 py-3 border-b">Name</th>
            <th className="px-6 py-3 border-b">Description</th>
            <th className="px-6 py-3 border-b">Price</th>
            <th className="px-6 py-3 border-b">Quantity</th>
            <th className="px-6 py-3 border-b text-center">Status</th>
            <th className="px-6 py-3 border-b text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {medicines.length > 0 ? (
            medicines.map((m) => (
              <tr
                key={m.id}
                className="hover:bg-blue-50 transition duration-200 border-b"
              >
                <td className="px-6 py-3">
                  {m.medicine_image ? (
                    <img
                      src={m.medicine_image}
                      alt={m.medicine_name}
                      className="w-14 h-14 object-cover rounded-lg shadow-sm"
                    />
                  ) : (
                    <span className="text-gray-400">No Image</span>
                  )}
                </td>

                <td className="px-6 py-3 font-semibold text-gray-800">
                  {m.medicine_name}
                </td>

                <td className="px-6 py-3 text-gray-600 truncate max-w-xs">
                  {m.medicine_description || "No description available"}
                </td>

                <td className="px-6 py-3 font-semibold text-green-600">
                  ₹{m.medicine_price}
                </td>

                <td className="px-6 py-3 text-gray-700">
                  {m.medicine_quantity}
                </td>

                <td className="px-6 py-3 text-center">
                  <span
                    className={`px-3 py-1 text-xs rounded-full ${
                      m.medicine_quantity > 0
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {m.medicine_quantity > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </td>

                <td className="px-6 py-3 text-center space-x-2">
                  {/* Edit button triggers parent edit handler */}
                  <button
                    onClick={() => onEdit(m)}
                    className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
                  >
                    Edit
                  </button>

                  {/* Delete button triggers parent delete handler */}
                  <button
                    onClick={() => onDelete(m.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="7"
                className="text-center py-6 text-gray-500 italic"
              >
                No medicines found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
