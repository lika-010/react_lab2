export default function Sidebar() {
  const menus = ["Dashboard", "Analytics", "Users", "Settings"];

  return (
    <aside className="hidden md:flex md:flex-col w-64 bg-slate-900 text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-8">MyDashboard</h2>

      <nav className="space-y-3">
        {menus.map((menu, index) => (
          <a
            key={index}
            href="#"
            className="block px-4 py-2 rounded-lg hover:bg-slate-800 transition"
          >
            {menu}
          </a>
        ))}
      </nav>
    </aside>
  );
}