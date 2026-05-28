import { useState, useEffect } from "react";
import Pagination from "./pagination";
import EditModal from "./editmodal";
import AddStudentModal from "./addnewmodal";
import Notification from "./notification";

export default function DataTable({ fetchUrl, columns, pageSize = 10 }) {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);

  // Edit modal states
  const [editingRow, setEditingRow] = useState(null);
  const [editForm, setEditForm] = useState({});

  // Add modal states
  const [adding, setAdding] = useState(false);
  const [addForm, setAddForm] = useState({});

  // Notification state
  const [notification, setNotification] = useState(null);

  // Show notification
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000); // hide after 3s
  };

  // Fetch data
  useEffect(() => {
    async function fetchData() {
      const res = await fetch(fetchUrl);
      const json = await res.json();
      setData(json);
    }
    fetchData();
  }, [fetchUrl]);

  const totalPages = Math.ceil(data.length / pageSize);
  const paginatedData = data.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Checkbox handlers
  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    const currentPageIds = paginatedData.map((d) => d.id);
    const allSelected = currentPageIds.every((id) => selectedIds.includes(id));
    setSelectedIds((prev) =>
      allSelected
        ? prev.filter((id) => !currentPageIds.includes(id))
        : [...new Set([...prev, ...currentPageIds])]
    );
  };

  const isAllSelected = paginatedData.every((d) => selectedIds.includes(d.id));

  // Edit modal handlers
  const handleEdit = (row) => {
    setEditingRow(row);
    setEditForm({ ...row });
  };
  const handleEditChange = (e) =>
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  const handleCloseModal = () => setEditingRow(null);
  const handleSave = () => {
    setData(data.map((d) => (d.id === editingRow.id ? editForm : d)));
    setEditingRow(null);
    showNotification("Student updated successfully", "success");
  };

  // Add modal handlers
  const handleAddChange = (e) =>
    setAddForm({ ...addForm, [e.target.name]: e.target.value });
  const handleAddSave = () => {
    const newId = data.length ? Math.max(...data.map((d) => d.id)) + 1 : 1;
    setData([...data, { id: newId, ...addForm }]);
    setAddForm({});
    setAdding(false);
    showNotification("New student added successfully", "success");
  };

  // Delete handler
  const handleDelete = (id) => {
    setData(data.filter((d) => d.id !== id));
    showNotification("Student deleted successfully", "success");
  };

  return (
    <div className="bg-white rounded shadow overflow-x-auto relative">
      {/* Notification */}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Add New Student Button */}
      <div className="flex justify-end p-4">
        <button
          onClick={() => setAdding(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
        >
          Add New Student
        </button>
      </div>

      {/* Table */}
      <table className="w-full border border-slate-300">
        <thead>
          <tr className="bg-slate-100 text-left">
            <th className="px-4 py-2 border">
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={toggleSelectAll}
              />
            </th>
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-2 border">
                {col.label}
              </th>
            ))}
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row) => (
            <tr key={row.id}>
              <td className="px-4 py-2 border">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(row.id)}
                  onChange={() => toggleSelect(row.id)}
                />
              </td>
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-2 border">
                  {row[col.key]}
                </td>
              ))}
              <td className="px-4 py-2 border flex gap-2">
                <button
                  onClick={() => handleEdit(row)}
                  className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(row.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* Edit Modal */}
      {editingRow && (
        <EditModal
          title="Edit Student"
          fields={columns}
          formData={editForm}
          onChange={handleEditChange}
          onCancel={handleCloseModal}
          onSave={handleSave}
        />
      )}

      {/* Add Modal */}
      {adding && (
        <AddStudentModal
          title="Add New Student"
          fields={columns}
          formData={addForm}
          onChange={handleAddChange}
          onCancel={() => setAdding(false)}
          onSave={handleAddSave}
        />
      )}
    </div>
  );
}