"use client";

import { useState } from "react";

type Emergency = {
  id: number;
  employer: string;
  location: string;
  jobType: "Full-Time" | "Part-Time" | "Seasonal";
  severity: "Low" | "Medium" | "High";
  description: string;
  contact: string;
  issuedAt: string;
  status: "Active" | "Resolved";
};

export default function EmergencyPage() {
  const [emergencies, setEmergencies] = useState<Emergency[]>([]);
  const [selectedEmergency, setSelectedEmergency] =
    useState<Emergency | null>(null);

  // Filters
  const [jobTypeFilter, setJobTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");

  /* ---------- Simulate Emergency ---------- */
  const triggerEmergency = () => {
    const newEmergency: Emergency = {
      id: Date.now(),
      employer: "Green Farm Pvt Ltd",
      location: "Field Block A, Thiruvallur",
      jobType: "Full-Time",
      severity: "High",
      description:
        "Heavy rain and lightning warning in field zone. Workers must stop work immediately and move to shelter.",
      contact: "+91 98765 43210",
      issuedAt: new Date().toLocaleString(),
      status: "Active",
    };

    setEmergencies((prev) => [newEmergency, ...prev]);
  };

  const acknowledgeEmergency = (id: number) => {
    setEmergencies((prev) =>
      prev.map((em) =>
        em.id === id ? { ...em, status: "Resolved" } : em
      )
    );
  };

  /* ---------- FILTER LOGIC ---------- */
  const filteredEmergencies = emergencies.filter((em) => {
    return (
      (jobTypeFilter === "All" || em.jobType === jobTypeFilter) &&
      (statusFilter === "All" || em.status === statusFilter) &&
      (severityFilter === "All" || em.severity === severityFilter)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <h1 className="text-2xl font-bold text-red-700 mb-6">
        🚨 Emergency Management
      </h1>

      {/* FILTER SECTION */}
      <div className="bg-white p-5 rounded-xl shadow-md mb-6 space-y-4">

        <h2 className="font-semibold text-gray-700">Filter Alerts</h2>

        <div className="grid md:grid-cols-3 gap-4">

          {/* Job Type Filter */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Job Type
            </label>
            <select
              value={jobTypeFilter}
              onChange={(e) => setJobTypeFilter(e.target.value)}
              className="w-full mt-1 border rounded-lg p-2"
            >
              <option>All</option>
              <option>Full-Time</option>
              <option>Part-Time</option>
              <option>Seasonal</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full mt-1 border rounded-lg p-2"
            >
              <option>All</option>
              <option>Active</option>
              <option>Resolved</option>
            </select>
          </div>

          {/* Severity Filter */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Severity
            </label>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="w-full mt-1 border rounded-lg p-2"
            >
              <option>All</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

        </div>
      </div>

      {/* DEMO TRIGGER BUTTON */}
      <button
        onClick={triggerEmergency}
        className="bg-red-600 text-white px-5 py-3 rounded-xl shadow hover:bg-red-700 transition mb-6"
      >
        Trigger Emergency (Demo)
      </button>

      {/* EMERGENCY LIST */}
      <div className="space-y-4">
        {filteredEmergencies.length === 0 && (
          <p className="text-gray-500">No matching emergency alerts.</p>
        )}

        {filteredEmergencies.map((em) => (
          <div
            key={em.id}
            onClick={() => setSelectedEmergency(em)}
            className={`p-4 rounded-xl shadow cursor-pointer border-l-4 ${
              em.status === "Active"
                ? "bg-red-100 border-red-600"
                : "bg-green-100 border-green-600"
            }`}
          >
            <div className="flex justify-between">
              <span className="font-semibold">{em.employer}</span>
              <span
                className={`text-sm font-semibold ${
                  em.status === "Active"
                    ? "text-red-600"
                    : "text-green-600"
                }`}
              >
                {em.status}
              </span>
            </div>

            <p className="text-sm text-gray-600">
              {em.location} • {em.jobType} • {em.severity}
            </p>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedEmergency && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white w-11/12 md:w-1/2 rounded-2xl shadow-2xl p-6">

            <h2 className="text-xl font-bold text-red-600 mb-4">
              Emergency Details
            </h2>

            <div className="space-y-3 text-sm text-gray-700">
              <p><strong>Employer:</strong> {selectedEmergency.employer}</p>
              <p><strong>Location:</strong> {selectedEmergency.location}</p>
              <p><strong>Job Type:</strong> {selectedEmergency.jobType}</p>
              <p><strong>Severity:</strong> {selectedEmergency.severity}</p>
              <p><strong>Issued At:</strong> {selectedEmergency.issuedAt}</p>
              <p><strong>Status:</strong> {selectedEmergency.status}</p>
              <p className="bg-gray-100 p-3 rounded">
                {selectedEmergency.description}
              </p>
              <p>
                <strong>Contact:</strong>{" "}
                <a
                  href={`tel:${selectedEmergency.contact}`}
                  className="text-blue-600 underline"
                >
                  {selectedEmergency.contact}
                </a>
              </p>
            </div>

            <div className="mt-6 flex justify-between">
              {selectedEmergency.status === "Active" && (
                <button
                  onClick={() =>
                    acknowledgeEmergency(selectedEmergency.id)
                  }
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  Acknowledge
                </button>
              )}

              <button
                onClick={() => setSelectedEmergency(null)}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
