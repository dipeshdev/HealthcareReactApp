import { Package, Search, Calendar, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";

export default function EquipmentLoanRegister() {
  const equipment = [
    { 
      id: 1, 
      item: "Wheelchair - Standard", 
      patient: "John Doe", 
      loanDate: "Dec 10, 2024",
      returnDate: "Dec 17, 2024",
      status: "active",
      overdue: false
    },
    { 
      id: 2, 
      item: "Walking Frame", 
      patient: "Mary Johnson", 
      loanDate: "Dec 8, 2024",
      returnDate: "Dec 15, 2024",
      status: "overdue",
      overdue: true
    },
    { 
      id: 3, 
      item: "Commode Chair", 
      patient: "Robert Smith", 
      loanDate: "Dec 12, 2024",
      returnDate: "Dec 19, 2024",
      status: "active",
      overdue: false
    },
  ];

  const getStatusColor = (status: string, overdue: boolean) => {
    if (overdue) return 'bg-red-100 text-red-800';
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'returned': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl text-gray-800">Equipment Loan Register</h1>
          <p className="text-sm text-gray-600">Track medical equipment loans</p>
        </div>
        <Button size="sm">
          <Package className="h-4 w-4 mr-2" />
          New Loan
        </Button>
      </div>
      
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Search equipment or patient..."
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1">
            <Calendar className="h-4 w-4 mr-2" />
            Filter by Date
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <AlertCircle className="h-4 w-4 mr-2" />
            Overdue Only
          </Button>
        </div>
      </div>
      
      <div className="space-y-3">
        {equipment.map((item) => (
          <Card key={item.id} className="p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-gray-400" />
                  <p className="text-sm text-gray-800">{item.item}</p>
                </div>
                <Badge className={getStatusColor(item.status, item.overdue)}>
                  {item.overdue ? 'Overdue' : item.status}
                </Badge>
              </div>
              
              <div className="bg-gray-50 p-3 rounded-md space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Patient:</span>
                  <span className="text-gray-700">{item.patient}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Loan Date:</span>
                  <span className="text-gray-700">{item.loanDate}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Return Date:</span>
                  <span className={`${item.overdue ? 'text-red-600' : 'text-gray-700'}`}>
                    {item.returnDate}
                  </span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Edit Loan
                </Button>
                <Button variant="ghost" size="sm" className="flex-1">
                  Mark Returned
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}