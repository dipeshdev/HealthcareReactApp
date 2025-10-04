import { useState } from "react";
import { Search, Filter, Plus, Eye, Edit, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface Client {
  id: string;
  urn: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  region: string;
  status: "Active" | "Discharged" | "Pending";
  lastVisit: string;
  assignedStaff: string;
}

const mockClients: Client[] = [
  {
    id: "1",
    urn: "12345678",
    firstName: "Sarah",
    lastName: "Johnson",
    dateOfBirth: "1975-03-15",
    gender: "Female",
    region: "Brisbane North",
    status: "Active",
    lastVisit: "2024-01-15",
    assignedStaff: "Dr. Smith"
  },
  {
    id: "2",
    urn: "87654321",
    firstName: "Michael",
    lastName: "Chen",
    dateOfBirth: "1962-08-22",
    gender: "Male",
    region: "Gold Coast",
    status: "Active",
    lastVisit: "2024-01-12",
    assignedStaff: "Nurse Williams"
  },
  {
    id: "3",
    urn: "11223344",
    firstName: "Elizabeth",
    lastName: "Brown",
    dateOfBirth: "1943-11-30",
    gender: "Female",
    region: "Sunshine Coast",
    status: "Discharged",
    lastVisit: "2023-12-20",
    assignedStaff: "Dr. Taylor"
  }
];

export default function Clients() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [regionFilter, setRegionFilter] = useState("all");

  const filteredClients = mockClients.filter(client => {
    const matchesSearch = 
      client.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.urn.includes(searchQuery);
    
    const matchesStatus = statusFilter === "all" || client.status.toLowerCase() === statusFilter;
    const matchesRegion = regionFilter === "all" || client.region === regionFilter;
    
    return matchesSearch && matchesStatus && matchesRegion;
  });

  const getStatusColor = (status: Client["status"]) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 border-green-200";
      case "Discharged":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl" style={{ color: 'var(--mater-blue)' }}>Client Management</h1>
          <p className="text-gray-600 mt-1">Manage and view client information</p>
        </div>
        <Button style={{ backgroundColor: 'var(--mater-teal)' }} className="text-white">
          <Plus className="h-4 w-4 mr-2" />
          Add Client
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name or URN..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                style={{ backgroundColor: 'var(--input-background)' }}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="discharged">Discharged</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
            <Select value={regionFilter} onValueChange={setRegionFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="Brisbane North">Brisbane North</SelectItem>
                <SelectItem value="Gold Coast">Gold Coast</SelectItem>
                <SelectItem value="Sunshine Coast">Sunshine Coast</SelectItem>
                <SelectItem value="Toowoomba">Toowoomba</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Showing {filteredClients.length} of {mockClients.length} clients
        </p>
      </div>

      {/* Client List */}
      <div className="space-y-4">
        {filteredClients.length === 0 ? (
          <Card>
            <CardContent className="pt-8 pb-8 text-center">
              <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg mb-2">No clients found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or filters</p>
            </CardContent>
          </Card>
        ) : (
          filteredClients.map((client) => (
            <Card key={client.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <User className="h-5 w-5" style={{ color: 'var(--mater-blue)' }} />
                      </div>
                      <div>
                        <h3 className="text-lg">{client.firstName} {client.lastName}</h3>
                        <p className="text-gray-600">URN: {client.urn}</p>
                      </div>
                      <Badge className={`ml-auto ${getStatusColor(client.status)}`}>
                        {client.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Date of Birth</p>
                        <p>{new Date(client.dateOfBirth).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Gender</p>
                        <p>{client.gender}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Region</p>
                        <p>{client.region}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Last Visit</p>
                        <p>{new Date(client.lastVisit).toLocaleDateString()}</p>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <p className="text-gray-500 text-sm">Assigned Staff</p>
                      <p className="text-sm">{client.assignedStaff}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2 ml-4">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}