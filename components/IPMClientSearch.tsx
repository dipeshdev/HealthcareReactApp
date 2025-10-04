import { useState } from "react";
import { Search, Calendar, Send, RefreshCw, Loader2, CheckCircle } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import materLogo from 'figma:asset/78edb5d8b83e140c8649cc90f629aba1e7dd2ea3.png';

interface IPMClientSearchProps {
  onCreateReferral: (patientName: string) => void;
}

export default function IPMClientSearch({ onCreateReferral }: IPMClientSearchProps) {
  const [urnSearch, setUrnSearch] = useState("");
  const [searchResults, setSearchResults] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isSynced, setIsSynced] = useState(false);

  // Mock client data
  const mockClients = [
    {
      urn: "URN001234",
      firstName: "John",
      lastName: "Doe",
      dateOfBirth: "1985-05-15",
      gender: "Male",
      region: "SEQ"
    },
    {
      urn: "URN001235", 
      firstName: "Jane",
      lastName: "Smith",
      dateOfBirth: "1978-12-22",
      gender: "Female", 
      region: "SEQ"
    },
    {
      urn: "URN001236",
      firstName: "Bob", 
      lastName: "Wilson",
      dateOfBirth: "1992-03-08",
      gender: "Male",
      region: "NQ"
    }
  ];

  const handleSearch = () => {
    if (!urnSearch.trim()) return;
    
    setIsSearching(true);
    setIsSynced(false);
    
    // Simulate search delay
    setTimeout(() => {
      const foundClient = mockClients.find(client => 
        client.urn.toLowerCase().includes(urnSearch.toLowerCase())
      );
      
      setSearchResults(foundClient || null);
      setIsSearching(false);
    }, 1000);
  };

  const handleSync = () => {
    setIsSyncing(true);
    // Simulate sync process
    setTimeout(() => {
      setIsSyncing(false);
      setIsSynced(true);
      toast.success("Client data synced successfully!", {
        description: "Patient information is now available locally for referral creation.",
        duration: 4000,
      });
    }, 2000);
  };

  const handleCreateReferral = () => {
    if (searchResults) {
      onCreateReferral(`${searchResults.firstName} ${searchResults.lastName}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content - PowerApps Mobile Layout */}
      <div className="px-4 py-6 space-y-6">
        {/* Search Form - PowerApps Style */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden powerapps-card">
          <div className="p-6 space-y-6">
            {/* URN Field - Primary Search */}
            <div className="space-y-3">
              <Label htmlFor="urn" className="text-base font-medium text-gray-700">
                URN (Primary Search)
              </Label>
              <div className="flex gap-3">
                <Input
                  id="urn"
                  value={urnSearch}
                  onChange={(e) => setUrnSearch(e.target.value)}
                  placeholder="Enter URN to search"
                  className="flex-1 h-12 text-base border-2 rounded-lg powerapps-focus"
                  style={{ backgroundColor: 'var(--input-background)' }}
                />
                <Button 
                  onClick={handleSearch}
                  disabled={isSearching || !urnSearch.trim()}
                  className="h-12 px-6"
                  style={{ backgroundColor: 'var(--mater-blue)' }}
                >
                  {isSearching ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 pt-6">
              <p className="text-sm text-gray-500 mb-4">Additional search fields:</p>
              
              {/* First Name Field */}
              <div className="space-y-3 mb-4">
                <Label htmlFor="firstName" className="text-base font-medium text-gray-700 flex items-center">
                  <span className="text-red-500 mr-2">*</span>
                  First Name
                </Label>
                <Input
                  id="firstName"
                  placeholder="Enter first name"
                  className="w-full h-12 text-base border-2 rounded-lg powerapps-focus opacity-60"
                  style={{ backgroundColor: 'var(--input-background)' }}
                  disabled
                />
              </div>

              {/* Last Name Field */}
              <div className="space-y-3 mb-4">
                <Label htmlFor="lastName" className="text-base font-medium text-gray-700 flex items-center">
                  <span className="text-red-500 mr-2">*</span>
                  Last Name
                </Label>
                <Input
                  id="lastName"
                  placeholder="Enter last name"
                  className="w-full h-12 text-base border-2 rounded-lg powerapps-focus opacity-60"
                  style={{ backgroundColor: 'var(--input-background)' }}
                  disabled
                />
              </div>

              {/* Date of Birth Field */}
              <div className="space-y-3 mb-4">
                <Label htmlFor="dob" className="text-base font-medium text-gray-700 flex items-center">
                  <span className="text-red-500 mr-2">*</span>
                  Date of Birth
                </Label>
                <div className="relative">
                  <Input
                    id="dob"
                    type="date"
                    className="w-full h-12 text-base border-2 rounded-lg pr-12 powerapps-focus opacity-60"
                    style={{ backgroundColor: 'var(--input-background)' }}
                    disabled
                  />
                  <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Gender Field */}
              <div className="space-y-3 mb-4">
                <Label htmlFor="gender" className="text-base font-medium text-gray-700 flex items-center">
                  <span className="text-red-500 mr-2">*</span>
                  Gender
                </Label>
                <Select disabled>
                  <SelectTrigger 
                    id="gender" 
                    className="w-full h-12 text-base border-2 rounded-lg powerapps-focus opacity-60"
                    style={{ backgroundColor: 'var(--input-background)' }}
                  >
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                    <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Region Field */}
              <div className="space-y-3">
                <Label htmlFor="region" className="text-base font-medium text-gray-700 flex items-center">
                  <span className="text-red-500 mr-2">*</span>
                  Region
                </Label>
                <Select defaultValue="seq" disabled>
                  <SelectTrigger 
                    id="region" 
                    className="w-full h-12 text-base border-2 rounded-lg powerapps-focus opacity-60"
                    style={{ backgroundColor: 'var(--input-background)' }}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="seq">SEQ</SelectItem>
                    <SelectItem value="nq">North Queensland</SelectItem>
                    <SelectItem value="cq">Central Queensland</SelectItem>
                    <SelectItem value="sw">South West</SelectItem>
                    <SelectItem value="wq">Wide Bay</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        {/* Search Results Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 powerapps-card">
          <h3 className="text-lg font-medium mb-6" style={{ color: 'var(--mater-blue)' }}>Search Results</h3>
          
          {!searchResults && !isSearching && (
            <div className="text-center py-12 text-gray-500">
              <Search className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <h4 className="text-lg font-medium mb-2">No search performed</h4>
              <p className="text-base">Enter URN above to search for clients</p>
              <p className="text-sm mt-2 text-gray-400">The system will search by URN number</p>
            </div>
          )}

          {isSearching && (
            <div className="text-center py-12">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" style={{ color: 'var(--mater-blue)' }} />
              <p className="text-gray-600">Searching for client...</p>
            </div>
          )}

          {searchResults && (
            <Card className="p-6 border-2" style={{ borderColor: 'var(--mater-teal)' }}>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-medium" style={{ color: 'var(--mater-blue)' }}>
                    Client Found
                  </h4>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">URN</p>
                    <p className="font-medium">{searchResults.urn}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Name</p>
                    <p className="font-medium">{searchResults.firstName} {searchResults.lastName}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Date of Birth</p>
                    <p className="font-medium">{searchResults.dateOfBirth}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Gender</p>
                    <p className="font-medium">{searchResults.gender}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-500">Region</p>
                    <p className="font-medium">{searchResults.region}</p>
                  </div>
                </div>

                <div className="pt-4 space-y-3">
                  {!isSynced && (
                    <Button 
                      onClick={handleSync}
                      disabled={isSyncing}
                      className="w-full h-12"
                      style={{ backgroundColor: 'var(--mater-teal)' }}
                    >
                      {isSyncing ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Syncing Locally...
                        </>
                      ) : (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Sync Locally
                        </>
                      )}
                    </Button>
                  )}

                  {isSynced && (
                    <>
                      {/* Success Message */}
                      <div className="flex items-center justify-center p-3 rounded-lg border-2 border-green-200 bg-green-50">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                        <span className="text-green-700 font-medium">Client synced successfully!</span>
                      </div>
                      
                      {/* Create Referral Button */}
                      <Button 
                        onClick={handleCreateReferral}
                        className="w-full h-12"
                        style={{ backgroundColor: 'var(--mater-blue)' }}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Create Referral for this client
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </Card>
          )}

          {searchResults === null && !isSearching && urnSearch && (
            <div className="text-center py-12 text-gray-500">
              <Search className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <h4 className="text-lg font-medium mb-2">No client found</h4>
              <p className="text-base">Could not find a client with URN: {urnSearch}</p>
              <p className="text-sm mt-2 text-gray-400">Please check the URN and try again</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}