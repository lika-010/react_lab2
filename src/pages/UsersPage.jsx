import { useState } from "react";
import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";

export default function UsersPage() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      role: "Admin",
      status: "Active",
      lastLogin: "2 min ago",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      role: "Teacher",
      status: "Active",
      lastLogin: "15 min ago",
    },
    {
      id: 3,
      name: "David Lee",
      email: "david@example.com",
      role: "Student",
      status: "Inactive",
      lastLogin: "Yesterday",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Student",
    status: "Active",
    lastLogin: "Just now",
  });

  // OPEN ADD
  const openAdd = () => {
    setForm({
      name: "",
      email: "",
      role: "Student",
      status: "Active",
      lastLogin: "Just now",
    });
    setEditId(null);
    setShowModal(true);
  };

  // OPEN EDIT
  const openEdit = (user) => {
    setForm(user);
    setEditId(user.id);
    setShowModal(true);
  };

  // SAVE (ADD + EDIT)
  const handleSave = () => {
    if (!form.name || !form.email) return;

    if (editId) {
      // UPDATE
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editId ? { ...u, ...form } : u
        )
      );
    } else {
      // ADD
      setUsers((prev) => [
        { ...form, id: Date.now() },
        ...prev,
      ]);
    }

    setShowModal(false);
  };

  // DELETE
  const handleDelete = (id) => {
    if (confirm("Are you sure to delete this user?")) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar />

      <div className="flex-1">
        <DashboardHeader title="Users" />

        <div className="p-6 space-y-6">

          {/* Welcome */}
          <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-2xl p-8 shadow-lg">
            <h1 className="text-3xl font-bold">
              User Management 👥
            </h1>

            <p className="mt-2 text-blue-100">
              Manage administrators, teachers and students from one place.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            <div className="bg-white rounded-xl shadow p-5">
              <h3>Total Users</h3>
              <p className="text-2xl font-bold text-blue-600">
                {users.length}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <h3>Active Users</h3>
              <p className="text-2xl font-bold text-green-600">
                {users.filter((u) => u.status === "Active").length}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <h3>Admins</h3>
              <p className="text-2xl font-bold text-purple-600">
                {users.filter((u) => u.role === "Admin").length}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow p-5">
              <h3>Inactive</h3>
              <p className="text-2xl font-bold text-red-500">
                {users.filter((u) => u.status === "Inactive").length}
              </p>
            </div>

          </div>

          {/* TABLE */}
          <div className="bg-white rounded-2xl shadow overflow-hidden">

            {/* TOOLBAR */}
            <div className="flex justify-between p-6 border-b">

              <div>
                <h2 className="text-2xl font-bold">User List</h2>
                <p className="text-slate-500">Manage all users</p>
              </div>

              <button
                onClick={openAdd}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg"
              >
                + Add User
              </button>

            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-50">
                  <tr>
                    <th className="p-4 text-left">User</th>
                    <th className="p-4 text-left">Role</th>
                    <th className="p-4 text-left">Status</th>
                    <th className="p-4 text-left">Last Login</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-t">

                      <td className="p-4">
                        <div>
                          <p className="font-bold">{user.name}</p>
                          <p className="text-sm text-slate-500">
                            {user.email}
                          </p>
                        </div>
                      </td>

                      <td className="p-4">{user.role}</td>

                      <td className="p-4">
                        {user.status}
                      </td>

                      <td className="p-4">
                        {user.lastLogin}
                      </td>

                      <td className="p-4 text-center space-x-2">

                        <button
                          onClick={() => openEdit(user)}
                          className="bg-yellow-500 text-white px-3 py-1 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(user.id)}
                          className="bg-red-600 text-white px-3 py-1 rounded"
                        >
                          Delete
                        </button>

                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

            </div>

          </div>

        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-6 rounded-xl w-96 space-y-3">

            <h2 className="text-xl font-bold">
              {editId ? "Edit User" : "Add User"}
            </h2>

            <input
              className="border w-full p-2 rounded"
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              className="border w-full p-2 rounded"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <select
              className="border w-full p-2 rounded"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            >
              <option>Admin</option>
              <option>Teacher</option>
              <option>Student</option>
            </select>

            <select
              className="border w-full p-2 rounded"
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <div className="flex justify-end gap-2">

              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}