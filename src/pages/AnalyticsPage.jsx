import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";

export default function AnalyticsPage({ activities = [] }) {
  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar />

      <div className="flex-1">
        <DashboardHeader title="Analytics" />

        <div className="p-6">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  Recent Activity
                </h2>
                <p className="text-sm text-slate-500">
                  Latest updates from the system
                </p>
              </div>

              <span className="bg-blue-100 text-blue-600 text-sm font-semibold px-3 py-1 rounded-full">
                {activities.length} Activities
              </span>
            </div>

            {activities.length === 0 ? (
              <div className="py-12 text-center text-slate-500">
                <div className="text-5xl mb-3">📋</div>
                <p>No recent activities found.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {activities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-slate-50 transition-all duration-300"
                  >
                    {/* Timeline Dot */}
                    <div className="mt-1">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    </div>

                    {/* Activity */}
                    <div className="flex-1">
                      <p className="text-slate-800 font-medium">
                        {activity}
                      </p>

                      <p className="text-sm text-slate-500 mt-1">
                        Just now
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}