import React, { useState, useEffect } from "react";
import { firefightersApi, schedulesApi } from "../services/api";
import { Firefighter, Shift } from "../types";

const AdminDashboard: React.FC = () => {
  const [firefighters, setFirefighters] = useState<Firefighter[]>([]);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [firefightersData, shiftsData] = await Promise.all([
        firefightersApi.getAll(),
        schedulesApi.getAll(),
      ]);
      setFirefighters(firefightersData);
      setShifts(shiftsData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateSchedule = async () => {
    try {
      await schedulesApi.generate();
      await loadData();
      alert("Schedule generated successfully!");
    } catch (error) {
      console.error("Error generating schedule:", error);
      alert("Error generating schedule");
    }
  };

  const handleDeleteFirefighter = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this firefighter?")) {
      try {
        await firefightersApi.delete(id);
        await loadData();
      } catch (error) {
        console.error("Error deleting firefighter:", error);
        alert("Error deleting firefighter");
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Admin Dashboard</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">Total Firefighters</h3>
            <p className="text-3xl font-bold text-indigo-600">{firefighters.length}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">Professional</h3>
            <p className="text-3xl font-bold text-green-600">
              {firefighters.filter(f => f.type === "PROFESSIONAL").length}
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">Volunteers</h3>
            <p className="text-3xl font-bold text-blue-600">
              {firefighters.filter(f => f.type === "VOLUNTEER").length}
            </p>
          </div>
        </div>

        <div className="flex space-x-4 mb-6">
          <button
            onClick={handleGenerateSchedule}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md"
          >
            Generate Schedule
          </button>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md"
          >
            {showAddForm ? "Cancel" : "Add Firefighter"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Firefighters</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {firefighters.map((firefighter) => (
                <div key={firefighter.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium text-gray-900">{firefighter.name}</h4>
                      <p className="text-sm text-gray-600">{firefighter.email}</p>
                      <p className="text-sm text-gray-500">
                        {firefighter.type} • {firefighter.competencies.join(", ")}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        firefighter.isActive 
                          ? "bg-green-100 text-green-800" 
                          : "bg-red-100 text-red-800"
                      }`}>
                        {firefighter.isActive ? "Active" : "Inactive"}
                      </span>
                      <button
                        onClick={() => handleDeleteFirefighter(firefighter.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Recent Shifts</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {shifts.slice(0, 5).map((shift) => (
                <div key={shift.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium text-gray-900">{shift.firefighter.name}</h4>
                      <p className="text-sm text-gray-600">
                        {new Date(shift.date).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-500">
                        {shift.type} • {new Date(shift.startTime).toLocaleTimeString()} - {new Date(shift.endTime).toLocaleTimeString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      shift.isGenerated 
                        ? "bg-blue-100 text-blue-800" 
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {shift.isGenerated ? "Generated" : "Manual"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;