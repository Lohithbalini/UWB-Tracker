import React, { useState, useEffect } from 'react';
import { Pencil, Trash2 } from 'lucide-react';

interface FloorPlan {
  id: string;
  name: string;
  imageUrl: string;
  width: number;
  height: number;
  scale: number;
  isActive: boolean;
}

const LOCAL_STORAGE_KEY = 'floorPlans';

export const FloorPlanGrid: React.FC = () => {
  const [floorPlans, setFloorPlans] = useState<FloorPlan[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedName, setEditedName] = useState<string>('');

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('FloorPlan');
    if (saved) setFloorPlans(JSON.parse(saved));
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (floorPlans.length !== 0)
      localStorage.setItem('FloorPlan', JSON.stringify(floorPlans));
  }, [floorPlans]);

  const handleDelete = (id: string) => {
    const confirm = window.confirm('Are you sure you want to delete this floor plan?');
    if (confirm) {
      setFloorPlans((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleEditName = (plan: FloorPlan) => {
    setEditingId(plan.id);
    setEditedName(plan.name);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Floor Plans</h2>
        {/* Upload button removed */}
      </div>

      {floorPlans.length === 0 ? (
        <p className="text-gray-500">loading....</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {floorPlans.map((plan) => (
            <div
              key={plan.id}
              className="border rounded-lg shadow hover:shadow-md transition p-4 relative"
            >
              <img
                src={plan.imageUrl}
                alt={plan.name}
                className="w-full h-48 object-cover rounded mb-4"
              />
              {editingId === plan.id ? (
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  onBlur={() => {
                    setFloorPlans((prev) =>
                      prev.map((p) =>
                        p.id === plan.id ? { ...p, name: editedName } : p
                      )
                    );
                    setEditingId(null);
                    setEditedName('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      (e.target as HTMLInputElement).blur();
                    }
                  }}
                  className="text-lg font-semibold border-b border-blue-500 focus:outline-none w-full"
                  autoFocus
                />
              ) : (
                <h3 className="text-lg font-semibold">{plan.name}</h3>
              )}
              <p className="text-sm text-gray-600">Scale: {plan.scale} px/m</p>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handleEditName(plan)}
                  className="flex items-center gap-1 px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  <Pencil className="w-4 h-4" />
                  Edit Name
                </button>
                <button
                  onClick={() => handleDelete(plan.id)}
                  className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};