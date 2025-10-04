import { Plus, FileText, Calendar, User } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export default function ProgressNotes() {
  const notes = [
    {
      id: 1,
      patient: "Alice Wilson",
      date: "Dec 15, 2024",
      time: "2:30 PM",
      note: "Patient showing significant improvement in mobility. Continues physical therapy exercises as prescribed.",
      author: "Nurse Thompson"
    },
    {
      id: 2,
      patient: "David Chen",
      date: "Dec 15, 2024",
      time: "1:15 PM",
      note: "Vital signs stable. Patient reports reduced pain levels. Medication adherence good.",
      author: "Nurse Rodriguez"
    },
    {
      id: 3,
      patient: "Emma Taylor",
      date: "Dec 14, 2024",
      time: "4:45 PM",
      note: "Initial assessment completed. Care plan established. Family education provided.",
      author: "Nurse Johnson"
    },
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl text-gray-800">Progress Notes</h1>
          <p className="text-sm text-gray-600">Patient care documentation</p>
        </div>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Note
        </Button>
      </div>
      
      <div className="space-y-4">
        {notes.map((note) => (
          <Card key={note.id} className="p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <p className="text-sm text-gray-800">{note.patient}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Calendar className="h-3 w-3" />
                  {note.date}
                </div>
              </div>
              
              <div className="bg-gray-50 p-3 rounded-md">
                <p className="text-sm text-gray-700 mb-2">{note.note}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>By: {note.author}</span>
                  <span>{note.time}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <FileText className="h-3 w-3 mr-1" />
                  Edit
                </Button>
                <Button variant="ghost" size="sm" className="flex-1">
                  View Full
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}