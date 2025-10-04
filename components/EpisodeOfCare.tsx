import { useState } from "react";
import { Calendar, Clock, User, Activity, Plus, Search, Filter } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface Episode {
  id: string;
  clientName: string;
  clientUrn: string;
  episodeType: string;
  startDate: string;
  endDate?: string;
  status: "Active" | "Completed" | "Suspended" | "Pending";
  priority: "High" | "Medium" | "Low";
  assignedStaff: string;
  department: string;
  description: string;
  lastActivity: string;
}

const mockEpisodes: Episode[] = [
  {
    id: "EP001",
    clientName: "Sarah Johnson",
    clientUrn: "12345678",
    episodeType: "Post-Acute Care",
    startDate: "2024-01-10",
    status: "Active",
    priority: "High",
    assignedStaff: "Dr. Smith",
    department: "Rehabilitation",
    description: "Post-surgical rehabilitation following hip replacement",
    lastActivity: "2024-01-15"
  },
  {
    id: "EP002",
    clientName: "Michael Chen",
    clientUrn: "87654321",
    episodeType: "Chronic Disease Management",
    startDate: "2023-12-15",
    status: "Active",
    priority: "Medium",
    assignedStaff: "Nurse Williams",
    department: "Community Care",
    description: "Ongoing diabetes management and wound care",
    lastActivity: "2024-01-12"
  },
  {
    id: "EP003",
    clientName: "Elizabeth Brown",
    clientUrn: "11223344",
    episodeType: "Palliative Care",
    startDate: "2023-11-20",
    endDate: "2023-12-20",
    status: "Completed",
    priority: "High",
    assignedStaff: "Dr. Taylor",
    department: "Palliative Care",
    description: "End-of-life care and family support",
    lastActivity: "2023-12-20"
  },
  {
    id: "EP004",
    clientName: "James Wilson",
    clientUrn: "55667788",
    episodeType: "Wound Management",
    startDate: "2024-01-08",
    status: "Pending",
    priority: "Medium",
    assignedStaff: "Nurse Davis",
    department: "Wound Care",
    description: "Complex wound dressing and monitoring",
    lastActivity: "2024-01-08"
  }
];

export default function EpisodeOfCare() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("all");

  const filteredEpisodes = mockEpisodes.filter(episode => {
    const matchesSearch = 
      episode.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      episode.clientUrn.includes(searchQuery) ||
      episode.episodeType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      episode.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || episode.status.toLowerCase() === statusFilter;
    const matchesPriority = priorityFilter === "all" || episode.priority.toLowerCase() === priorityFilter;
    const matchesTab = activeTab === "all" || 
      (activeTab === "active" && episode.status === "Active") ||
      (activeTab === "pending" && episode.status === "Pending") ||
      (activeTab === "completed" && episode.status === "Completed");
    
    return matchesSearch && matchesStatus && matchesPriority && matchesTab;
  });

  const getStatusColor = (status: Episode["status"]) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 border-green-200";
      case "Completed":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Suspended":
        return "bg-red-100 text-red-800 border-red-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityColor = (priority: Episode["priority"]) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800 border-red-200";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTabCount = (tabName: string) => {
    switch (tabName) {
      case "active":
        return mockEpisodes.filter(e => e.status === "Active").length;
      case "pending":
        return mockEpisodes.filter(e => e.status === "Pending").length;
      case "completed":
        return mockEpisodes.filter(e => e.status === "Completed").length;
      default:
        return mockEpisodes.length;
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl" style={{ color: 'var(--mater-blue)' }}>Episode of Care</h1>
          <p className="text-gray-600 mt-1">Manage patient care episodes and treatment plans</p>
        </div>
        <Button style={{ backgroundColor: 'var(--mater-teal)' }} className="text-white">
          <Plus className="h-4 w-4 mr-2" />
          New Episode
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all" className="flex items-center gap-2">
            All <Badge variant="secondary">{getTabCount("all")}</Badge>
          </TabsTrigger>
          <TabsTrigger value="active" className="flex items-center gap-2">
            Active <Badge variant="secondary">{getTabCount("active")}</Badge>
          </TabsTrigger>
          <TabsTrigger value="pending" className="flex items-center gap-2">
            Pending <Badge variant="secondary">{getTabCount("pending")}</Badge>
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center gap-2">
            Completed <Badge variant="secondary">{getTabCount("completed")}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search episodes by client, URN, or type..."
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
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-full md:w-40">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Results Summary */}
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              Showing {filteredEpisodes.length} of {mockEpisodes.length} episodes
            </p>
          </div>

          {/* Episode List */}
          <div className="space-y-4">
            {filteredEpisodes.length === 0 ? (
              <Card>
                <CardContent className="pt-8 pb-8 text-center">
                  <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg mb-2">No episodes found</h3>
                  <p className="text-gray-600">Try adjusting your search criteria or filters</p>
                </CardContent>
              </Card>
            ) : (
              filteredEpisodes.map((episode) => (
                <Card key={episode.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <Activity className="h-5 w-5" style={{ color: 'var(--mater-blue)' }} />
                          </div>
                          <div>
                            <h3 className="text-lg">{episode.episodeType}</h3>
                            <p className="text-gray-600">Episode ID: {episode.id}</p>
                          </div>
                          <div className="ml-auto flex gap-2">
                            <Badge className={getStatusColor(episode.status)}>
                              {episode.status}
                            </Badge>
                            <Badge className={getPriorityColor(episode.priority)}>
                              {episode.priority}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="mb-3">
                          <p className="text-gray-700">{episode.description}</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-gray-400" />
                            <div>
                              <p className="text-gray-500">Client</p>
                              <p>{episode.clientName} (URN: {episode.clientUrn})</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <div>
                              <p className="text-gray-500">Start Date</p>
                              <p>{new Date(episode.startDate).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <div>
                              <p className="text-gray-500">Last Activity</p>
                              <p>{new Date(episode.lastActivity).toLocaleDateString()}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-3">
                          <div>
                            <p className="text-gray-500">Assigned Staff</p>
                            <p>{episode.assignedStaff}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Department</p>
                            <p>{episode.department}</p>
                          </div>
                        </div>
                        
                        {episode.endDate && (
                          <div className="mt-3">
                            <p className="text-gray-500 text-sm">End Date</p>
                            <p className="text-sm">{new Date(episode.endDate).toLocaleDateString()}</p>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-col gap-2 ml-4">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          Edit Episode
                        </Button>
                        {episode.status === "Active" && (
                          <Button variant="outline" size="sm" style={{ color: 'var(--mater-teal)' }}>
                            Add Activity
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}