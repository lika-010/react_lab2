import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar />

      <div className="flex-1">
        <DashboardHeader title="Settings" />

        <div className="p-6 space-y-6">

          {/* Profile Settings */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              Profile Settings
            </h2>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue="Sang Tith Phalika"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  defaultValue="phalika@example.com"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Account Settings */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              Account Settings
            </h2>

            <div className="space-y-5">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Username
                </label>
                <input
                  type="text"
                  defaultValue="admin"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Change Password
                </label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              Notification Settings
            </h2>

            <div className="space-y-4">

              <label className="flex items-center justify-between">
                <span>Email Notifications</span>
                <input type="checkbox" defaultChecked className="w-5 h-5" />
              </label>

              <label className="flex items-center justify-between">
                <span>SMS Notifications</span>
                <input type="checkbox" className="w-5 h-5" />
              </label>

              <label className="flex items-center justify-between">
                <span>Push Notifications</span>
                <input type="checkbox" defaultChecked className="w-5 h-5" />
              </label>

            </div>
          </div>

          {/* Security */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              Security
            </h2>

            <div className="space-y-4">

              <label className="flex items-center justify-between">
                <span>Enable Two-Factor Authentication</span>
                <input type="checkbox" className="w-5 h-5" />
              </label>

              <label className="flex items-center justify-between">
                <span>Remember This Device</span>
                <input type="checkbox" defaultChecked className="w-5 h-5" />
              </label>

            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition">
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}