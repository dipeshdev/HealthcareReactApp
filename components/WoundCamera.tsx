import { Camera, Image, Upload, Eye } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export default function WoundCamera() {
  const woundPhotos = [
    { id: 1, patient: "John Doe", date: "Dec 15, 2024", location: "Left ankle", status: "healing" },
    { id: 2, patient: "Mary Smith", date: "Dec 14, 2024", location: "Right knee", status: "monitoring" },
    { id: 3, patient: "Robert Jones", date: "Dec 13, 2024", location: "Lower back", status: "improving" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healing': return 'text-green-600';
      case 'monitoring': return 'text-yellow-600';
      case 'improving': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="space-y-2">
        <h1 className="text-xl text-gray-800">Wound Camera</h1>
        <p className="text-sm text-gray-600">Document wound healing progress</p>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <Button className="h-20 flex-col space-y-2">
          <Camera className="h-6 w-6" />
          <span className="text-xs">Take Photo</span>
        </Button>
        <Button variant="outline" className="h-20 flex-col space-y-2">
          <Upload className="h-6 w-6" />
          <span className="text-xs">Upload Image</span>
        </Button>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-gray-700">Recent Documentation</h3>
          <Button variant="ghost" size="sm">
            <Image className="h-4 w-4 mr-1" />
            View All
          </Button>
        </div>
        
        {woundPhotos.map((photo) => (
          <Card key={photo.id} className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <Image className="h-6 w-6 text-gray-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-800">{photo.patient}</p>
                <p className="text-xs text-gray-500">{photo.location}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500">{photo.date}</span>
                  <span className={`text-xs ${getStatusColor(photo.status)}`}>
                    • {photo.status}
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}