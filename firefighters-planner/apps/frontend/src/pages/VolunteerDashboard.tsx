import React, { useState, useEffect } from "react";
import { schedulesApi, availabilityApi } from "../services/api";
import { Shift, Availability } from "../types";
import { useAuth } from "../hooks/useAuth";

const VolunteerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [availability, setAvailability] = useState<Availability[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [shiftsData, availabilityData] = await Promise.all([
        schedulesApi.getAll(),
        availabilityApi.getByFirefighter(user?.id || ""),
      ]);
      setShifts(shiftsData);
      setAvailability(availabilityData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvailabilityChange = async (date: string, isAvailable: boolean) => {
    try {
      await availabilityApi.create({
        firefighterId: user?.id || "",
        date,
        isAvailable,
      });
      await loadData();
    } catch (error) {
      console.error("Error updating availability:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  const myShifts = shifts.filter(shift => shift.firefighterId === user?.id);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">My Dashboard</h2>
        <p className="text-gray-600">Welcome back, {user?.email}!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">My Shifts</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {myShifts.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No shifts assigned yet</p>
              ) : (
                myShifts.map((shift) => (
                  <div key={shift.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {new Date(shift.date).toLocaleDateString()}
                        </h4>
                        <p className="text-sm text-gray-600">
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
                ))
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Availability</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">
                Mark your availability for the next 7 days:
              </p>
              {Array.from({ length: 7 }, (_, i) => {
                const date = new Date();
                date.setDate(date.getDate() + i);
                const dateStr = date.toISOString().split('T')[0];
                const existingAvailability = availability.find(a => a.date === dateStr);
                
                return (
                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm font-medium text-gray-900">
                      {date.toLocaleDateString()}
                    </span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleAvailabilityChange(dateStr, true)}
                        className={`px-3 py-1 text-xs rounded-full ${
                          existingAvailability?.isAvailable === true
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-600 hover:bg-green-50"
                        }`}
                      >
                        Available
                      </button>
                      <button
                        onClick={() => handleAvailabilityChange(dateStr, false)}
                        className={`px-3 py-1 text-xs rounded-full ${
                          existingAvailability?.isAvailable === false
                            ? "bg-red-100 text-red-800"
                            : "bg-gray-100 text-gray-600 hover:bg-red-50"
                        }`}
                      >
                        Unavailable
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;