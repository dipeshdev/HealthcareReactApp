import { FileText, Clock, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

export default function NursingHandover() {
  const handovers = [
    { 
      id: 1, 
      patient: "Mary Johnson", 
      priority: "high", 
      time: "8:00 AM",
      notes: "Requires vital sign monitoring every 2 hours",
      completed: false
    },
    { 
      id: 2, 
      patient: "Robert Brown", 
      priority: "medium", 
      time: "9:30 AM",
      notes: "Medication administration due",
      completed: true
    },
    { 
      id: 3, 
      patient: "Sarah Davis", 
      priority: "low", 
      time: "11:00 AM",
      notes: "Follow-up assessment needed",
      completed: false
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl" style={{ color: 'var(--mater-blue)' }}>Nursing Handover</h1>
          <p className="text-sm text-gray-600">Patient care transitions</p>
        </div>
        <Button size="sm" style={{ backgroundColor: 'var(--mater-blue)' }} className="text-white hover:opacity-90">
          <FileText className="h-4 w-4 mr-2" />
          New Handover
        </Button>
      </div>
      
      <div className="space-y-3">
        {handovers.map((handover) => (
          <Card key={handover.id} className="p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm text-gray-800">{handover.patient}</p>
                  <Badge className={getPriorityColor(handover.priority)}>
                    {handover.priority}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-3 w-3 text-gray-400" />
                  <p className="text-xs text-gray-500">{handover.time}</p>
                </div>
                <p className="text-xs text-gray-600">{handover.notes}</p>
              </div>
              <div className="ml-2">
                {handover.completed ? (
                  <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--mater-teal)' }} />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                )}
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full border-blue-200 hover:bg-blue-50"
              style={{ color: 'var(--mater-blue)' }}
            >
              {handover.completed ? "View Details" : "Mark Complete"}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}