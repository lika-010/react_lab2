import { useState } from "react";
import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import DataTable from "../components/ui/datatable";

export default function StudentPage() {
  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar />

      <div className="flex-1">
        <DashboardHeader title="Students" />

        <div className="p-6">
          <DataTable
            fetchUrl="https://jsonplaceholder.typicode.com/users"
            columns={columns}
            pageSize={10}
          />
        </div>
      </div>
    </div>
  );
}