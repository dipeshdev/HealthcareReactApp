import { useState } from "react";
import { Send, Clock, CheckCircle, AlertCircle, Search, Filter, FileText, UserCheck, Plus, ArrowUpDown, Calendar, Building2, Trash2, X } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";

interface ReferralsProps {
  onCreateReferral: () => void;
  onViewReferral: (referralId: string) => void;
  onViewDraft: (patientName?: string, draftData?: any) => void;
}

export default function Referrals({ onCreateReferral, onViewReferral, onViewDraft }: ReferralsProps) {
  // Extended mock data for referrals with updated statuses
  const allReferrals = [
    { 
      id: "REF-001", 
      patient: "John Doe", 
      urn: "URN001234",
      email: "john.doe@email.com",
      serviceUnit: "HITH", 
      discipline: "Nursing",
      status: "accepted", 
      createdDate: "2024-12-15",
      modifiedDate: "2024-12-16",
      referralDate: "2024-12-15",
      estimatedDischargeDate: "2024-12-25",
      referrer: "Dr. Smith",
      isDraft: false
    },
    { 
      id: "REF-002", 
      patient: "Jane Smith", 
      urn: "URN001235",
      email: "jane.smith@email.com",
      serviceUnit: "Allied Health", 
      discipline: "Physiotherapy",
      status: "declined", 
      createdDate: "2024-12-14",
      modifiedDate: "2024-12-15",
      referralDate: "2024-12-14",
      estimatedDischargeDate: "2024-12-22",
      referrer: "Dr. Johnson",
      isDraft: false
    },
    { 
      id: "REF-003", 
      patient: "Bob Wilson", 
      urn: "URN001236",
      email: "bob.wilson@email.com",
      serviceUnit: "HITH", 
      discipline: "Medical",
      status: "discharged", 
      createdDate: "2024-12-13",
      modifiedDate: "2024-12-20",
      referralDate: "2024-12-13",
      estimatedDischargeDate: "2024-12-20",
      referrer: "Dr. Brown",
      isDraft: false
    },
    { 
      id: "REF-004", 
      patient: "Alice Thompson", 
      urn: "URN001239",
      email: "alice.thompson@email.com",
      serviceUnit: "Allied Health", 
      discipline: "Occupational Therapy",
      status: "accepted", 
      createdDate: "2024-12-12",
      modifiedDate: "2024-12-14",
      referralDate: "2024-12-12",
      estimatedDischargeDate: "2024-12-30",
      referrer: "Dr. Wilson",
      isDraft: false
    },
    { 
      id: "REF-005", 
      patient: "David Martinez", 
      urn: "URN001240",
      email: "david.martinez@email.com",
      serviceUnit: "HITH", 
      discipline: "Social Work",
      status: "inactive", 
      createdDate: "2024-12-11",
      modifiedDate: "2024-12-18",
      referralDate: "2024-12-11",
      estimatedDischargeDate: "2024-12-28",
      referrer: "Dr. Lee",
      isDraft: false
    },
    { 
      id: "REF-006", 
      patient: "Emma Davis", 
      urn: "URN001241",
      email: "emma.davis@email.com",
      serviceUnit: "Allied Health", 
      discipline: "Speech Pathology",
      status: "accepted", 
      createdDate: "2024-12-10",
      modifiedDate: "2024-12-12",
      referralDate: "2024-12-10",
      estimatedDischargeDate: "2024-12-29",
      referrer: "Dr. Garcia",
      isDraft: false
    },
    { 
      id: "REF-007", 
      patient: "James Rodriguez", 
      urn: "URN001242",
      email: "james.rodriguez@email.com",
      serviceUnit: "HITH", 
      discipline: "Pharmacist",
      status: "discharged", 
      createdDate: "2024-12-09",
      modifiedDate: "2024-12-19",
      referralDate: "2024-12-09",
      estimatedDischargeDate: "2024-12-19",
      referrer: "Dr. Chen",
      isDraft: false
    },
    { 
      id: "REF-008", 
      patient: "Lisa Anderson", 
      urn: "URN001243",
      email: "lisa.anderson@email.com",
      serviceUnit: "Allied Health", 
      discipline: "Dietics",
      status: "declined", 
      createdDate: "2024-12-08",
      modifiedDate: "2024-12-10",
      referralDate: "2024-12-08",
      estimatedDischargeDate: "2024-12-26",
      referrer: "Dr. White",
      isDraft: false
    },
    { 
      id: "REF-009", 
      patient: "Michael Brown", 
      urn: "URN001244",
      email: "michael.brown@email.com",
      serviceUnit: "HITH", 
      discipline: "Exercise Physiology",
      status: "accepted", 
      createdDate: "2024-12-07",
      modifiedDate: "2024-12-09",
      referralDate: "2024-12-07",
      estimatedDischargeDate: "2024-12-31",
      referrer: "Dr. Taylor",
      isDraft: false
    },
    { 
      id: "REF-010", 
      patient: "Sarah Johnson", 
      urn: "URN001245",
      email: "sarah.johnson@email.com",
      serviceUnit: "Allied Health", 
      discipline: "Psychology",
      status: "inactive", 
      createdDate: "2024-12-06",
      modifiedDate: "2024-12-17",
      referralDate: "2024-12-06",
      estimatedDischargeDate: "2024-12-27",
      referrer: "Dr. Adams",
      isDraft: false
    },
    { 
      id: "REF-011", 
      patient: "Kevin Wilson", 
      urn: "URN001246",
      email: "kevin.wilson@email.com",
      serviceUnit: "HITH", 
      discipline: "Enteral Nutrition",
      status: "accepted", 
      createdDate: "2024-12-05",
      modifiedDate: "2024-12-07",
      referralDate: "2024-12-05",
      estimatedDischargeDate: "2024-12-24",
      referrer: "Dr. Moore",
      isDraft: false
    },
    { 
      id: "REF-012", 
      patient: "Nancy Clark", 
      urn: "URN001247",
      email: "nancy.clark@email.com",
      serviceUnit: "Allied Health", 
      discipline: "Allied Health Assistant",
      status: "discharged", 
      createdDate: "2024-12-04",
      modifiedDate: "2024-12-21",
      referralDate: "2024-12-04",
      estimatedDischargeDate: "2024-12-21",
      referrer: "Dr. Thompson",
      isDraft: false
    },
    { 
      id: "REF-013", 
      patient: "Robert Garcia", 
      urn: "URN001248",
      email: "robert.garcia@email.com",
      serviceUnit: "HITH", 
      discipline: "AIN",
      status: "declined", 
      createdDate: "2024-12-03",
      modifiedDate: "2024-12-05",
      referralDate: "2024-12-03",
      estimatedDischargeDate: "2024-12-23",
      referrer: "Dr. Martinez",
      isDraft: false
    },
    
    // Draft referrals with some mandatory fields missing
    { 
      id: "DRAFT-001", 
      patient: "Sarah Connor", 
      urn: "URN001237",
      email: "sarah.connor@email.com",
      serviceUnit: "Allied Health", 
      discipline: "Occupational Therapy",
      status: "draft", 
      createdDate: "2024-12-16",
      modifiedDate: "2024-12-16",
      referralDate: "2024-12-16",
      estimatedDischargeDate: "",
      referrer: "Dr. Davis",
      isDraft: true
    },
    { 
      id: "DRAFT-002", 
      patient: "Michael Johnson", 
      urn: "URN001238",
      email: "michael.johnson@email.com",
      serviceUnit: "", // Missing mandatory field
      discipline: "",   // Missing mandatory field
      status: "draft", 
      createdDate: "2024-12-16",
      modifiedDate: "2024-12-16",
      referralDate: "2024-12-16",
      estimatedDischargeDate: "",
      referrer: "", // Missing mandatory field
      isDraft: true
    },
    { 
      id: "DRAFT-003", 
      patient: "", // Missing mandatory field
      urn: "URN001249",
      email: "",
      serviceUnit: "HITH", 
      discipline: "Nursing",
      status: "draft", 
      createdDate: "2024-12-15",
      modifiedDate: "2024-12-15",
      referralDate: "2024-12-15",
      estimatedDischargeDate: "",
      referrer: "Dr. Smith",
      isDraft: true
    },
    { 
      id: "DRAFT-004", 
      patient: "Jennifer Lee", 
      urn: "URN001250",
      email: "jennifer.lee@email.com",
      serviceUnit: "Allied Health", 
      discipline: "Physiotherapy",
      status: "draft", 
      createdDate: "2024-12-14",
      modifiedDate: "2024-12-14",
      referralDate: "2024-12-14",
      estimatedDischargeDate: "",
      referrer: "", // Missing mandatory field
      isDraft: true
    },
    { 
      id: "DRAFT-005", 
      patient: "William Turner", 
      urn: "URN001251",
      email: "william.turner@email.com",
      serviceUnit: "", // Missing mandatory field
      discipline: "Medical",
      status: "draft", 
      createdDate: "2024-12-13",
      modifiedDate: "2024-12-13",
      referralDate: "2024-12-13",
      estimatedDischargeDate: "",
      referrer: "Dr. Wilson",
      isDraft: true
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [serviceUnitFilter, setServiceUnitFilter] = useState("all");
  const [serviceUnitQuickFilter, setServiceUnitQuickFilter] = useState("all");
  const [disciplineFilter, setDisciplineFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("modifiedDate");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [drafts, setDrafts] = useState(allReferrals.filter(ref => ref.isDraft));

  const draftReferrals = drafts;
  const completedReferrals = allReferrals.filter(ref => !ref.isDraft);

  const sortReferrals = (referrals: typeof allReferrals) => {
    return [...referrals].sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case "createdDate":
          comparison = new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime();
          break;
        case "modifiedDate":
          comparison = new Date(a.modifiedDate).getTime() - new Date(b.modifiedDate).getTime();
          break;
        case "referralDate":
          comparison = new Date(a.referralDate).getTime() - new Date(b.referralDate).getTime();
          break;
        case "estimatedDischargeDate":
          if (!a.estimatedDischargeDate && !b.estimatedDischargeDate) return 0;
          if (!a.estimatedDischargeDate) return 1;
          if (!b.estimatedDischargeDate) return -1;
          comparison = new Date(a.estimatedDischargeDate).getTime() - new Date(b.estimatedDischargeDate).getTime();
          break;
        default:
          return 0;
      }
      
      return sortOrder === "desc" ? -comparison : comparison;
    });
  };

  const filterReferrals = (referrals: typeof allReferrals) => {
    let filtered = referrals.filter(referral => {
      const matchesSearch = searchTerm === "" || 
        referral.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
        referral.urn.toLowerCase().includes(searchTerm.toLowerCase()) ||
        referral.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        referral.id.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesServiceUnitQuick = serviceUnitQuickFilter === "all" || referral.serviceUnit === serviceUnitQuickFilter;
      const matchesServiceUnit = serviceUnitFilter === "all" || referral.serviceUnit === serviceUnitFilter;
      const matchesDiscipline = disciplineFilter === "all" || referral.discipline === disciplineFilter;
      const matchesStatus = statusFilter === "all" || referral.status === statusFilter;
      
      return matchesSearch && matchesServiceUnitQuick && matchesServiceUnit && matchesDiscipline && matchesStatus;
    });
    
    return sortReferrals(filtered);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted': return <CheckCircle className="h-4 w-4" />;
      case 'declined': return <AlertCircle className="h-4 w-4" />;
      case 'discharged': return <Calendar className="h-4 w-4" />;
      case 'draft': return <FileText className="h-4 w-4" />;
      case 'inactive': return <Clock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'bg-green-100 text-green-800 border-green-200';
      case 'declined': return 'bg-red-100 text-red-800 border-red-200';
      case 'discharged': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'draft': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'inactive': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const clearFilters = () => {
    setServiceUnitFilter("all");
    setDisciplineFilter("all");
    setStatusFilter("all");
  };

  const getSortLabel = (value: string) => {
    switch (value) {
      case "modifiedDate": return "Modified Date";
      case "referralDate": return "Referral Date";
      case "estimatedDischargeDate": return "Estimated Discharge Date";
      default: return "Modified Date";
    }
  };

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === "asc" ? "desc" : "asc");
  };

  const handleDiscardDraft = (draftId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDrafts(prev => prev.filter(draft => draft.id !== draftId));
  };

  const handleViewDraft = (draft: any) => {
    onViewDraft(draft.patient, draft);
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl" style={{ color: 'var(--mater-blue)' }}>Referrals</h1>
          <p className="text-sm text-gray-600">Manage patient referrals</p>
        </div>
        <Button 
          style={{ backgroundColor: 'var(--mater-teal)' }} 
          className="text-white hover:opacity-90 touch-target"
          onClick={onCreateReferral}
        >
          <Plus className="h-4 w-4 mr-2" />
          New Referral
        </Button>
      </div>
      
      {/* Search and Filter Bar */}
      <div className="space-y-3">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by URN, name, email, referral number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
          
          {/* Sort Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-12 px-4 touch-target">
                <ArrowUpDown className="h-4 w-4 mr-2" />
                Sort
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => setSortBy("modifiedDate")}>
                Modified Date
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy("referralDate")}>
                Referral Date
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy("estimatedDischargeDate")}>
                Estimated Discharge Date
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Sort Order Button */}
          <Button 
            variant="outline" 
            size="sm" 
            onClick={toggleSortOrder}
            className="h-12 px-3 touch-target"
          >
            <ArrowUpDown className="h-4 w-4" />
          </Button>

          {/* Filter Button */}
          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="h-12 px-4 touch-target">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-[300px]">
              <SheetHeader>
                <SheetTitle>Filter Referrals</SheetTitle>
              </SheetHeader>
              
              <div className="space-y-6 mt-6 px-4">
                <div>
                  <label className="text-sm font-medium mb-2 block text-center">Service Unit</label>
                  <Select value={serviceUnitFilter} onValueChange={setServiceUnitFilter}>
                    <SelectTrigger className="h-12 mx-auto">
                      <SelectValue placeholder="All Service Units" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Service Units</SelectItem>
                      <SelectItem value="HITH">HITH</SelectItem>
                      <SelectItem value="Allied Health">Allied Health</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block text-center">Discipline</label>
                  <Select value={disciplineFilter} onValueChange={setDisciplineFilter}>
                    <SelectTrigger className="h-12 mx-auto">
                      <SelectValue placeholder="All Disciplines" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Disciplines</SelectItem>
                      <SelectItem value="AIN">AIN</SelectItem>
                      <SelectItem value="Allied Health Assistant">Allied Health Assistant</SelectItem>
                      <SelectItem value="Dietics">Dietics</SelectItem>
                      <SelectItem value="Enteral Nutrition">Enteral Nutrition</SelectItem>
                      <SelectItem value="Exercise Physiology">Exercise Physiology</SelectItem>
                      <SelectItem value="Medical">Medical</SelectItem>
                      <SelectItem value="Nursing">Nursing</SelectItem>
                      <SelectItem value="Occupational Therapy">Occupational Therapy</SelectItem>
                      <SelectItem value="Pharmacist">Pharmacist</SelectItem>
                      <SelectItem value="Physiotherapy">Physiotherapy</SelectItem>
                      <SelectItem value="Psychology">Psychology</SelectItem>
                      <SelectItem value="Social Work">Social Work</SelectItem>
                      <SelectItem value="Speech Pathology">Speech Pathology</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block text-center">Status</label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="h-12 mx-auto">
                      <SelectValue placeholder="All Statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="accepted">Accepted</SelectItem>
                      <SelectItem value="declined">Declined</SelectItem>
                      <SelectItem value="discharged">Discharged</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2 px-2">
                  <Button 
                    variant="outline" 
                    onClick={clearFilters}
                    className="flex-1 h-12"
                  >
                    Clear
                  </Button>
                  <Button 
                    onClick={() => setIsFilterOpen(false)}
                    className="flex-1 h-12"
                    style={{ backgroundColor: 'var(--mater-blue)' }}
                  >
                    Apply
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        
        {/* Sort indicator */}
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Sorted by {getSortLabel(sortBy)} ({sortOrder === "desc" ? "newest" : "oldest"} first)
          </span>
        </div>
      </div>

      {/* Service Unit Quick Filter Tabs */}
      <Tabs value={serviceUnitQuickFilter} onValueChange={setServiceUnitQuickFilter} className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger 
            value="all" 
            className="flex items-center gap-2 text-sm font-medium"
          >
            <Building2 className="h-4 w-4" />
            All Units
          </TabsTrigger>
          <TabsTrigger 
            value="HITH" 
            className="flex items-center gap-2 text-sm font-medium"
          >
            HITH
          </TabsTrigger>
          <TabsTrigger 
            value="Allied Health" 
            className="flex items-center gap-2 text-sm font-medium"
          >
            Allied Health
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Draft vs All Referrals Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-12">
          <TabsTrigger 
            value="all" 
            className="flex items-center gap-2 text-sm font-medium"
          >
            <UserCheck className="h-4 w-4" />
            All Referrals
          </TabsTrigger>
          <TabsTrigger 
            value="drafts" 
            className="flex items-center gap-2 text-sm font-medium"
          >
            <FileText className="h-4 w-4" />
            Drafts ({draftReferrals.length})
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="space-y-3 mt-4">
          {filterReferrals(completedReferrals).length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-gray-500">No referrals found matching your criteria</p>
            </Card>
          ) : (
            filterReferrals(completedReferrals).map((referral) => (
              <Card 
                key={referral.id} 
                className="p-4 hover:shadow-md transition-all cursor-pointer active:scale-[0.98] powerapps-card"
                onClick={() => onViewReferral(referral.id)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{referral.patient}</p>
                    <p className="text-sm text-gray-600">URN: {referral.urn}</p>
                  </div>
                  <Badge className={`border ${getStatusColor(referral.status)}`}>
                    <span className="flex items-center gap-1">
                      {getStatusIcon(referral.status)}
                      {referral.status.toUpperCase()}
                    </span>
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Service Unit:</span>
                    <span className="font-medium">{referral.serviceUnit}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Discipline:</span>
                    <span className="font-medium">{referral.discipline}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Referrer:</span>
                    <span className="font-medium">{referral.referrer}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Date:</span>
                    <span className="font-medium">{referral.referralDate}</span>
                  </div>
                </div>
              </Card>
            ))
          )}
        </TabsContent>
        
        <TabsContent value="drafts" className="space-y-3 mt-4">
          {filterReferrals(draftReferrals).length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-gray-500">No draft referrals found</p>
            </Card>
          ) : (
            filterReferrals(draftReferrals).map((referral) => (
              <Card 
                key={referral.id} 
                className="p-4 hover:shadow-md transition-all cursor-pointer active:scale-[0.98] powerapps-card border-l-4 border-l-yellow-500 relative"
                onClick={() => handleViewDraft(referral)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">
                      {referral.patient || "(Patient not selected)"}
                    </p>
                    <p className="text-sm text-gray-600">URN: {referral.urn}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={`border ${getStatusColor(referral.status)}`}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(referral.status)}
                        DRAFT
                      </span>
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => handleDiscardDraft(referral.id, e)}
                      className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Service Unit:</span>
                    <span className={`font-medium ${!referral.serviceUnit ? 'text-red-500 italic' : ''}`}>
                      {referral.serviceUnit || "Missing"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Discipline:</span>
                    <span className={`font-medium ${!referral.discipline ? 'text-red-500 italic' : ''}`}>
                      {referral.discipline || "Missing"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Referrer:</span>
                    <span className={`font-medium ${!referral.referrer ? 'text-red-500 italic' : ''}`}>
                      {referral.referrer || "Missing"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Started:</span>
                    <span className="font-medium">{referral.createdDate}</span>
                  </div>
                </div>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}