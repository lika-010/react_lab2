import { useState } from "react";
import DashboardHeader from "../components/DashboardHeader";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import ProfileCard from "../components/ProfileCard";
import ActivityList from "./AnalyticsPage";

export default function DashboardPage() {
  const [stats] = useState([
    { title: "Total Users", value: 1200, color: "bg-blue-600" },
    { title: "Orders", value: 340, color: "bg-green-600" },
    { title: "Revenue", value: "$8,500", color: "bg-purple-600" },
    { title: "Messages", value: 89, color: "bg-orange-500" },
  ]);

  const [activities] = useState([
    "New user registered",
    "Order #1001 has been placed",
    "Payment received successfully",
    "Profile information updated",
  ]);

  const savedUser = JSON.parse(localStorage.getItem("user"));

  const user = {
    name: savedUser?.name || "Guest User",
    role: "Student",
    email: savedUser?.email || "No email",
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar />

      <div className="flex-1">
        <DashboardHeader title="Dashboard" />

        <main className="p-6 space-y-6">

          {/* Welcome Card */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-8 shadow-lg">
            <h1 className="text-3xl font-bold">
              Welcome, {user.name}! 👋
            </h1>

            <p className="mt-2 text-blue-100">
              Have a great day. Here's what's happening today.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((item, index) => (
              <StatCard
                key={index}
                title={item.title}
                value={item.value}
                color={item.color}
              />
            ))}
          </div>

          {/* Profile & Activities */}
          {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ProfileCard user={user} />
            <ActivityList activities={activities} />
          </div> */}

          {/* Extra Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Course Summary */}
            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-xl font-bold mb-4">
                Course Summary
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span>Total Courses</span>
                  <span className="font-bold">18</span>
                </div>

                <div className="flex justify-between">
                  <span>Completed</span>
                  <span className="font-bold text-green-600">12</span>
                </div>

                <div className="flex justify-between">
                  <span>In Progress</span>
                  <span className="font-bold text-orange-500">6</span>
                </div>

              </div>
            </div>

            {/* Announcements */}
            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-xl font-bold mb-4">
                Announcements
              </h2>

              <ul className="space-y-3 text-slate-700">
                <li>📢 New semester starts next Monday.</li>
                <li>📅 Student registration closes on Friday.</li>
                <li>🎉 Annual Tech Event on July 15.</li>
                <li>📚 Library will open until 9 PM this week.</li>
              </ul>
            </div>

          </div>

          {/* System Status */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-5">
              System Status
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

              <div className="text-center">
                <div className="text-3xl">🟢</div>
                <p className="font-semibold mt-2">Server</p>
                <p className="text-green-600">Online</p>
              </div>

              <div className="text-center">
                <div className="text-3xl">💾</div>
                <p className="font-semibold mt-2">Database</p>
                <p className="text-green-600">Connected</p>
              </div>

              <div className="text-center">
                <div className="text-3xl">👥</div>
                <p className="font-semibold mt-2">Active Users</p>
                <p className="text-blue-600">154</p>
              </div>

              <div className="text-center">
                <div className="text-3xl">⚡</div>
                <p className="font-semibold mt-2">Performance</p>
                <p className="text-green-600">Excellent</p>
              </div>

            </div>
          </div>

        </main>
      </div>
    </div>
  );
}