export default function DashboardHeader({ title }) {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm px-6 py-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        {/* Left */}
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            {title}
          </h1>

          <p className="text-slate-500 mt-1">
            Welcome back! Have a productive day.
          </p>

          <p className="text-sm text-slate-400 mt-1">
            {currentDate}
          </p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">

          {/* Search */}
          <div className="hidden md:block">
            <input
              type="text"
              placeholder="Search..."
              className="w-64 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Notification */}
          <button className="relative bg-slate-100 hover:bg-slate-200 p-3 rounded-full transition">
            🔔
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <h4 className="font-semibold text-slate-800">
                Admin
              </h4>

              <p className="text-xs text-slate-500">
                Administrator
              </p>
            </div>

            <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow">
              A
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}