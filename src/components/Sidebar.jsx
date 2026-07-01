import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const menus = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Students", path: "/students" },
    { name: "Analytics", path: "/analytics" },
    { name: "Users", path: "/users" },
    { name: "Settings", path: "/settings" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="hidden md:flex md:flex-col w-64 bg-slate-900 text-white min-h-screen p-6 justify-between">

      {/* TOP MENU */}
      <div>
        <h2 className="text-2xl font-bold mb-8">MyDashboard</h2>

        <nav className="space-y-3">
          {menus.map((menu, index) => (
            <Link
              key={index}
              to={menu.path}
              className="block px-4 py-2 rounded-lg hover:bg-slate-800 transition"
            >
              {menu.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* LOGOUT */}
      <div className="border-t border-slate-700 pt-4">
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>

    </aside>
  );
}