import React, { useState, useRef, useEffect } from 'react';
import { Upload, X, Image, CheckCircle } from 'lucide-react';

interface FloorPlanUploadProps {
  onClose: () => void;
  onSave: (floorPlan: any) => void;
}

export const FloorPlanUpload: React.FC<FloorPlanUploadProps> = ({ onClose, onSave }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [floorPlanName, setFloorPlanName] = useState('');
  const [scale, setScale] = useState(10);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // useEffect(() => {
  //   localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(floorPlans));
  // }, []);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = (file: File) => {
    if (file.type.startsWith('image/')) {
      setUploadedFile(file);
      setFloorPlanName(file.name.replace(/\.[^/.]+$/, "")); // Remove file extension
      
      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
        }
      }, 200);
    }
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleSave = () => {
    if (uploadedFile && floorPlanName && uploadProgress === 100) {
      // Create object URL for the uploaded file
      const imageUrl = URL.createObjectURL(uploadedFile);
      
      const newFloorPlan = {
        id: `floor-plan-${Date.now()}`,
        name: floorPlanName,
        imageUrl: imageUrl,
        width: 800,
        height: 600,
        scale: scale,
        isActive: false
      };
      
      onSave(newFloorPlan);
      onClose();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Upload Floor Plan</h3>
        <button 
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
          dragActive 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
          className="hidden"
        />
        
        {!uploadedFile ? (
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <Upload className="w-6 h-6 text-gray-400" />
            </div>
            <div>
              <p className="text-lg font-medium text-gray-900">Drop your floor plan here</p>
              <p className="text-sm text-gray-500 mt-1">
                or <button 
                  onClick={handleFileSelect}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  browse to upload
                </button>
              </p>
            </div>
            <p className="text-xs text-gray-400">
              Supports: PNG, JPG, SVG up to 10MB
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              {uploadProgress < 100 ? (
                <Upload className="w-6 h-6 text-green-600" />
              ) : (
                <CheckCircle className="w-6 h-6 text-green-600" />
              )}
            </div>
            
            <div>
              <p className="text-lg font-medium text-gray-900">{uploadedFile.name}</p>
              <p className="text-sm text-gray-500">
                {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            
            {uploadProgress < 100 ? (
              <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2 text-green-600">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Upload complete</span>
              </div>
            )}
          </div>
        )}
      </div>

      {uploadedFile && uploadProgress === 100 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Floor Plan Name
              </label>
              <input
                type="text"
                value={floorPlanName}
                onChange={(e) => setFloorPlanName(e.target.value)}
                placeholder="Main Warehouse Floor"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Scale (pixels per meter)
              </label>
              <input
                type="number"
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                placeholder="10"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              disabled={!floorPlanName.trim()}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save Floor Plan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};