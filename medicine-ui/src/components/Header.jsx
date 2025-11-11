export default function Header({ onAddClick, onLogout }) {
  return (
    <div className="bg-blue-900 text-white flex justify-between items-center px-6 py-4 shadow-md">
      <h1 className="text-2xl font-bold"> Medicine Management Software</h1>

      <div className="flex gap-4">
        <button
          onClick={onAddClick}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Medicine
        </button>

        <button
          onClick={onLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

    </div>
  );
}
