import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";

export default function StudentPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    id: null,
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase())
  );

  const openAddModal = () => {
    setForm({
      id: null,
      name: "",
      email: "",
      phone: "",
    });

    setShowModal(true);
  };

  const openEditModal = (student) => {
    setForm(student);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.email || !form.phone) {
      alert("Please fill all fields");
      return;
    }

    if (form.id) {
      setStudents((prev) =>
        prev.map((s) => (s.id === form.id ? form : s))
      );
    } else {
      setStudents((prev) => [
        {
          ...form,
          id: Date.now(),
        },
        ...prev,
      ]);
    }

    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this student?")) {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar />

      <div className="flex-1">
        <DashboardHeader title="Students" />

        <div className="p-6">

          {/* Header */}
          <div className="bg-white rounded-xl shadow p-5 mb-6 flex flex-col md:flex-row justify-between gap-4">

            <input
              type="text"
              placeholder="Search student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg px-4 py-2 w-full md:w-80 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <button
              onClick={openAddModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
            >
              + Add Student
            </button>

          </div>

          {/* Table */}
          <div className="bg-white rounded-xl shadow overflow-hidden">

            <table className="w-full">

              <thead className="bg-slate-100">

                <tr>

                  <th className="p-3 text-left">Name</th>

                  <th className="p-3 text-left">Email</th>

                  <th className="p-3 text-left">Phone</th>

                  <th className="p-3 text-center">Action</th>

                </tr>

              </thead>

              <tbody>

                {filteredStudents.map((student) => (

                  <tr
                    key={student.id}
                    className="border-t hover:bg-slate-50"
                  >
                    <td className="p-3">{student.name}</td>

                    <td className="p-3">{student.email}</td>

                    <td className="p-3">{student.phone}</td>

                    <td className="p-3">

                      <div className="flex justify-center gap-2">

                        <button
                          onClick={() => openEditModal(student)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(student.id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* Modal */}

        {showModal && (

          <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

            <div className="bg-white rounded-xl shadow-xl w-96 p-6">

              <h2 className="text-xl font-bold mb-5">

                {form.id ? "Edit Student" : "Add Student"}

              </h2>

              <div className="space-y-4">

                <input
                  className="w-full border rounded-lg px-4 py-2"
                  placeholder="Student Name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                />

                <input
                  className="w-full border rounded-lg px-4 py-2"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                />

                <input
                  className="w-full border rounded-lg px-4 py-2"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value,
                    })
                  }
                />

              </div>

              <div className="flex justify-end gap-3 mt-6">

                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded border"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSave}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
                >
                  Save
                </button>

              </div>

            </div>

          </div>

        )}

      </div>
    </div>
  );
}