// src/components/floor-view/floor-view.tsx (or .tsx)
import React from 'react';
import { FloorPlanGrid } from '../LiveTracking/FloorPlanGrid'; // adjust the path as needed

export const Floorview: React.FC = () => {
  return (
    <div className="p-6">
      <FloorPlanGrid />
    </div>
  );
};

