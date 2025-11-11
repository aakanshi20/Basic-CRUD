
import { useState, useEffect } from "react";

import api from "../api/axios";


const API_URL = "http://127.0.0.1:8000/medicine/";

export default function MedicineFormModal({ isOpen, onClose, onSuccess, selectedMedicine }) {
  const [formData, setFormData] = useState({

    medicine_name: "",
    medicine_description: "",
    medicine_price: "",
    medicine_quantity: "",
    medicine_image: null,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");


  useEffect(() => {
    if (selectedMedicine) {
      setFormData({
        medicine_name: selectedMedicine.medicine_name || "",
        medicine_description: selectedMedicine.medicine_description || "",
        medicine_price: selectedMedicine.medicine_price || "",
        medicine_quantity: selectedMedicine.medicine_quantity || "",
        medicine_image: null,
      });
    } else {
      setFormData({
        medicine_name: "",
        medicine_description: "",
        medicine_price: "",
        medicine_quantity: "",
        medicine_image: null,
      });
    }
  }, [selectedMedicine]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const form = new FormData();

      // ✅ Add "action" only for CREATE
      if (!selectedMedicine) {
        form.append("action", "createMedicine");
      }
       else {
      form.append("id", selectedMedicine.id);
    }

      // ✅ Add all other form fields
      for (const key in formData) {
        if (formData[key] !== null && formData[key] !== undefined) {
          form.append(key, formData[key]);
        }
      }


      const url = selectedMedicine
        ? "http://127.0.0.1:8000/medicine/updateMedicine/"
        : "http://127.0.0.1:8000/medicine/createMedicine/";

      const res =selectedMedicine
      ? await api.put(url,form,{
        headers: { "Content-Type": "multipart/form-data" },
      })
      :await api.post(url, form, {

        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data?.success) {
        setMessage(
          selectedMedicine
          ?"✅ Medicine updated successfully!"
          :"✅ Medicine added successfully!");
        setTimeout(() => {
          onSuccess?.(); // refresh list
          onClose(); // close modal
        }, 1000);
      } else {
        setMessage("❌ Failed to add medicine.");
      }
    } catch (err) {
      console.error(err);
      setMessage("⚠️ Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-gray-700 text-xl"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold text-indigo-700 mb-4 text-center">
          {selectedMedicine ? "Edit Medicine" : "Add New Medicine"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Medicine Name
            </label>
            <input
              type="text"
              name="medicine_name"
              value={formData.medicine_name}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Description
            </label>
            <textarea
              name="medicine_description"
              value={formData.medicine_description}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
              rows="3"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Price (₹)
              </label>
              <input
                type="number"
                name="medicine_price"
                value={formData.medicine_price}
                onChange={handleChange}
                className="w-full border rounded-lg p-2"
                step="0.01"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Quantity
              </label>
              <input
                type="number"
                name="medicine_quantity"
                value={formData.medicine_quantity}
                onChange={handleChange}
                className="w-full border rounded-lg p-2"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Upload Image
            </label>
            <input
              type="file"
              name="medicine_image"
              accept="image/*"
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition ${loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
          >
            {loading ? "Submitting..." : selectedMedicine ? "Update Medicine" : "Add Medicine"}

          </button>

          {message && (
            <p
              className={`text-center mt-2 ${message.startsWith("✅") ? "text-green-600" : "text-red-600"
                }`}
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}





