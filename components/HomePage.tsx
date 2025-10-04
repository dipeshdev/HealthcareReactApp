import { Plus, Send, Clock, Calendar, Users, Star, ArrowRight, Activity } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import materLogo from 'figma:asset/78edb5d8b83e140c8649cc90f629aba1e7dd2ea3.png';

interface HomePageProps {
  onNavigate: (page: 'home' | 'ipm-search' | 'clients' | 'referrals' | 'episode-of-care') => void;
  onCreateReferral: () => void;
}

export default function HomePage({ onNavigate, onCreateReferral }: HomePageProps) {
  return (
    <div className="px-4 py-6 space-y-6 bg-gradient-to-b from-blue-50 to-white min-h-screen mobile-container">
      {/* Welcome Header - PowerApps Style */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <img 
            src={materLogo} 
            alt="Mater At Home" 
            className="h-12 w-auto"
          />
        </div>
        <h1 className="text-xl text-gray-800 mb-2 font-medium">Welcome to</h1>
        <h2 className="text-lg font-medium" style={{ color: 'var(--mater-blue)' }}>Mater At-Home Mobile App</h2>
      </div>

      {/* Quick Referral Section - PowerApps Card Style */}
      <Card className="powerapps-card">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 text-lg" style={{ color: 'var(--mater-blue)' }}>
            <Send className="h-6 w-6" />
            Quick Referral
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            className="w-full justify-start touch-button text-white font-medium" 
            style={{ backgroundColor: 'var(--mater-teal)' }}
            onClick={onCreateReferral}
          >
            <Plus className="h-5 w-5 mr-3" />
            Create New Referral
          </Button>
          
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="touch-button text-sm font-medium"
              onClick={() => onNavigate('ipm-search')}
            >
              <Users className="h-4 w-4 mr-2" />
              Find Client
            </Button>
            <Button 
              variant="outline" 
              className="touch-button text-sm font-medium"
              onClick={() => onNavigate('clients')}
            >
              <Activity className="h-4 w-4 mr-2" />
              View Clients
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Favorites Section - PowerApps Card Style */}
      <Card className="powerapps-card">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 text-lg" style={{ color: 'var(--mater-blue)' }}>
            <Star className="h-6 w-6" />
            Favorites & Quick Links
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* My Referrals */}
          <Button 
            variant="outline" 
            className="w-full justify-between touch-button powerapps-focus" 
            onClick={() => onNavigate('referrals')}
          >
            <div className="flex items-center gap-3">
              <Send className="h-5 w-5" style={{ color: 'var(--mater-teal)' }} />
              <span className="font-medium">My Referrals</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="px-2 py-1">8</Badge>
              <ArrowRight className="h-5 w-5" />
            </div>
          </Button>

          {/* Waitlist Episode of Care */}
          <Button 
            variant="outline" 
            className="w-full justify-between touch-button powerapps-focus" 
            onClick={() => onNavigate('episode-of-care')}
          >
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5" style={{ color: 'var(--mater-teal)' }} />
              <span className="font-medium">Waitlist Episodes</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="px-2 py-1">3</Badge>
              <ArrowRight className="h-5 w-5" />
            </div>
          </Button>

          {/* Active Episodes */}
          <Button 
            variant="outline" 
            className="w-full justify-between touch-button powerapps-focus" 
            onClick={() => onNavigate('episode-of-care')}
          >
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5" style={{ color: 'var(--mater-teal)' }} />
              <span className="font-medium">Active Episodes</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="px-2 py-1">12</Badge>
              <ArrowRight className="h-5 w-5" />
            </div>
          </Button>

          {/* Pending Reviews */}
          <Button 
            variant="outline" 
            className="w-full justify-between touch-button powerapps-focus" 
            onClick={() => onNavigate('clients')}
          >
            <div className="flex items-center gap-3">
              <Activity className="h-5 w-5" style={{ color: 'var(--mater-teal)' }} />
              <span className="font-medium">Pending Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 px-2 py-1">5</Badge>
              <ArrowRight className="h-5 w-5" />
            </div>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}