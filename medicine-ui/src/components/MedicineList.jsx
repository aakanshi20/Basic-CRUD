import { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Header";
import MedicineFormModal from "./MedicineForm";
import MedicineTable from "./MedicineTable";

const API_URL = "http://127.0.0.1:8000/medicine/";

export default function MedicinePage({ onLogout }) {
  const [medicines, setMedicines] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(null); // ✅ Added for edit

  // 🟢 Fetch all medicines
  const fetchMedicines = async () => {
    try {
      const res = await axios.post(`${API_URL}getMedicine/`, {
        action: "getMedicine",
      });
      setMedicines(res.data?.data || []);
    } catch (err) {
      console.error("Error fetching medicines:", err);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // 🔴 Delete handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this medicine?")) return;
    try {
      await axios.delete(`${API_URL}deleteMedicine/${id}/`);
      fetchMedicines();
    } catch (err) {
      console.error("Error deleting medicine:", err);
    }
  };

  // 🟡 Edit handler
  const handleEdit = (medicine) => {
    setSelectedMedicine(medicine); // ✅ store data of selected medicine
    setModalOpen(true);
  };

  // 🟢 Add new handler
  const handleAdd = () => {
    setSelectedMedicine(null); // ✅ clear form for new entry
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#B0E0E6]">
      {/* Header */}
      <Header onAddClick={handleAdd} onLogout={onLogout} />


      {/* <div className="flex justify-end p-4">
        <button
          onClick={onLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div> */}


      {/* Medicine Table */}
      <div className="p-6">
        <MedicineTable
          medicines={medicines}
          onDelete={handleDelete}
          onEdit={handleEdit}   // ✅ pass edit handler
        />
      </div>

      {/* ✅ Place this here, at the end */}
      <MedicineFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={fetchMedicines}
        selectedMedicine={selectedMedicine}   // ✅ new prop
      />
    </div>
  );
}
