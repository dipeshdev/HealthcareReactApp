import { useState } from "react";
import { Menu, Home, Search, Send, Users, Calendar } from "lucide-react";
import { Button } from "./components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "./components/ui/sheet";
import { Toaster } from "./components/ui/sonner";
import HomePage from "./components/HomePage";
import IPMClientSearch from "./components/IPMClientSearch";
import Clients from "./components/Clients";
import Referrals from "./components/Referrals";
import CreateReferral from "./components/CreateReferral";
import ReferralDetails from "./components/ReferralDetails";
import EpisodeOfCare from "./components/EpisodeOfCare";
import materLogo from 'figma:asset/78edb5d8b83e140c8649cc90f629aba1e7dd2ea3.png';

type Page = 'home' | 'ipm-search' | 'clients' | 'referrals' | 'create-referral' | 'referral-details' | 'episode-of-care';

const menuItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'ipm-search', label: 'iPM Client Search', icon: Search },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'referrals', label: 'Referrals', icon: Send },
  { id: 'episode-of-care', label: 'Episode of Care', icon: Calendar },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedReferralId, setSelectedReferralId] = useState<string | null>(null);
  const [selectedPatientName, setSelectedPatientName] = useState<string | null>(null);
  const [selectedDraftData, setSelectedDraftData] = useState<any>(null);

  const handleMenuClick = (pageId: Page) => {
    setCurrentPage(pageId);
    setIsMenuOpen(false);
  };

  const handleNavigateToCreateReferral = (patientName?: string, draftData?: any) => {
    setSelectedPatientName(patientName || null);
    setSelectedDraftData(draftData || null);
    setCurrentPage('create-referral');
  };

  const handleNavigateToReferralDetails = (referralId: string) => {
    setSelectedReferralId(referralId);
    setCurrentPage('referral-details');
  };

  const handleBackToReferrals = () => {
    setCurrentPage('referrals');
    setSelectedReferralId(null);
    setSelectedPatientName(null);
    setSelectedDraftData(null);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleMenuClick} onCreateReferral={handleNavigateToCreateReferral} />;
      case 'ipm-search':
        return <IPMClientSearch onCreateReferral={handleNavigateToCreateReferral} />;
      case 'clients':
        return <Clients />;
      case 'referrals':
        return <Referrals 
          onCreateReferral={handleNavigateToCreateReferral}
          onViewReferral={handleNavigateToReferralDetails}
          onViewDraft={handleNavigateToCreateReferral}
        />;
      case 'create-referral':
        return <CreateReferral onBack={handleBackToReferrals} initialPatientName={selectedPatientName} initialDraftData={selectedDraftData} />;
      case 'referral-details':
        return <ReferralDetails 
          referralId={selectedReferralId} 
          onBack={handleBackToReferrals} 
        />;
      case 'episode-of-care':
        return <EpisodeOfCare />;
      default:
        return <HomePage onNavigate={handleMenuClick} />;
    }
  };

  const currentMenuItem = menuItems.find(item => item.id === currentPage);
  
  // Get display title for current page
  const getPageTitle = () => {
    switch (currentPage) {
      case 'create-referral':
        return 'Create Referral';
      case 'referral-details':
        return 'Referral Details';
      default:
        return currentMenuItem?.label || 'Mater At-Home';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - PowerApps Mobile Optimized */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 safe-top">
        <div className="flex items-center justify-between px-4 py-3 min-h-[56px]">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" style={{ color: 'var(--mater-blue)' }} />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-[320px] p-0">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <SheetDescription className="sr-only">Navigate between different sections of the Mater At-Home app</SheetDescription>
              <div className="flex flex-col h-full">
                {/* Menu Header */}
                <div className="p-6 text-white" style={{ backgroundColor: 'var(--mater-blue)' }}>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center p-2">
                      <img 
                        src={materLogo} 
                        alt="Mater" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h2 className="text-lg font-medium">Mater At-Home</h2>
                      <p className="text-sm text-blue-100">Mobile App</p>
                    </div>
                  </div>
                </div>
                
                {/* Menu Items - PowerApps Touch Optimized */}
                <div className="flex-1 p-4">
                  <nav className="space-y-3">
                    {menuItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = currentPage === item.id;
                      
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleMenuClick(item.id as Page)}
                          className={`w-full flex items-center space-x-4 p-4 rounded-xl text-left transition-all duration-200 min-h-[56px] ${
                            isActive 
                              ? 'border-2 border-blue-200 shadow-sm' 
                              : 'text-gray-700 hover:bg-gray-50 active:bg-gray-100'
                          }`}
                          style={isActive ? { 
                            backgroundColor: 'rgb(219 234 254)', 
                            color: 'var(--mater-blue)' 
                          } : {}}
                        >
                          <Icon 
                            className="h-6 w-6 flex-shrink-0" 
                            style={{ color: isActive ? 'var(--mater-teal)' : 'inherit' }}
                          />
                          <span className="text-base font-medium">{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
                
                {/* Menu Footer */}
                <div className="p-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500 text-center">
                    Version 1.0.0
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
          
          <h1 className="text-lg font-medium flex-1 text-center mx-4" style={{ color: 'var(--mater-blue)' }}>
            {getPageTitle()}
          </h1>
          
          <div className="w-[44px]" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Main Content - PowerApps Mobile Container */}
      <div className="pb-safe-bottom">
        {renderCurrentPage()}
      </div>

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}