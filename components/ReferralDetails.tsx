import { useState } from "react";
import { ArrowLeft, Save, Check, X, Trash2, Power, MoreVertical, Calendar, User, Building, FileText, Clock, AlertCircle, Edit, UserPlus, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar as CalendarComponent } from "./ui/calendar";
import { toast } from "sonner@2.0.3";

interface ReferralDetailsProps {
  referralId: string | null;
  onBack: () => void;
}

export default function ReferralDetails({ referralId, onBack }: ReferralDetailsProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showDeactivateDialog, setShowDeactivateDialog] = useState(false);

  // Mock referral data - in real app would fetch based on referralId
  const [referralData, setReferralData] = useState({
    id: referralId || "REF-001",
    patient: "John Doe",
    urn: "URN001234",
    email: "john.doe@email.com",
    serviceUnit: "HITH",
    referralDate: "2024-12-15",
    referralSource: "Emergency Department",
    referrer: "Dr. Smith",
    primaryDiscipline: "Nursing",
    status: "accepted",
    
    // Additional details
    referredConsultant: "Dr. Johnson",
    inpatientClinicalArea: "Cardiology Ward",
    plannedTransferDate: "2024-12-18",
    hospitalAdmissionDate: "2024-12-14",
    estimatedDischargeDate: "2024-12-25",
    primaryDiagnosis: "Acute myocardial infarction with complications requiring ongoing cardiac monitoring and medication management.",
    reasonForReferral: "Patient requires specialized cardiac care at home with IV medications and monitoring. Family preferred home care option to reduce hospital length of stay.",
    comorbidities: "Type 2 diabetes mellitus, hypertension, previous stroke in 2019 with mild residual weakness on left side. Recent history of pneumonia in October 2024."
  });

  // Note: In a real app, you would install date-fns. For this demo, we'll use a simple formatter
  const format = (date: Date | string | null, formatStr: string) => {
    if (!date) return "";
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString();
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted': return { icon: Check, color: 'text-green-600' };
      case 'declined': return { icon: X, color: 'text-red-600' };
      case 'discharged': return { icon: Calendar, color: 'text-blue-600' };
      case 'draft': return { icon: FileText, color: 'text-yellow-600' };
      case 'inactive': return { icon: Clock, color: 'text-gray-600' };
      default: return { icon: Clock, color: 'text-gray-600' };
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

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Referral saved successfully");
  };

  const handleSaveAndClose = () => {
    setIsEditing(false);
    toast.success("Referral saved successfully");
    onBack();
  };

  const handleAccept = () => {
    setReferralData(prev => ({ ...prev, status: 'accepted' }));
    toast.success("Referral accepted successfully");
  };

  const handleDecline = () => {
    setReferralData(prev => ({ ...prev, status: 'declined' }));
    toast.success("Referral declined");
  };

  const handleDelete = () => {
    toast.success("Referral deleted successfully");
    setShowDeleteDialog(false);
    onBack();
  };

  const handleDeactivate = () => {
    setReferralData(prev => ({ ...prev, status: 'inactive' }));
    toast.success("Referral deactivated successfully");
    setShowDeactivateDialog(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setReferralData(prev => ({ ...prev, [field]: value }));
  };

  const statusInfo = getStatusIcon(referralData.status);
  const StatusIcon = statusInfo.icon;

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onBack}
            className="p-2 touch-target"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl" style={{ color: 'var(--mater-blue)' }}>
              Referral Details
            </h1>
            <p className="text-sm text-gray-600">{referralData.id}</p>
          </div>
        </div>

        {/* Action Menu */}
        <div className="flex items-center gap-2">
          {!isEditing && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setIsEditing(true)}
              className="touch-target"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          )}
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="touch-target">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={handleSaveAndClose}>
                <Save className="h-4 w-4 mr-2" />
                Save & Close
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={() => setShowDeactivateDialog(true)}
                className="text-orange-600"
              >
                <Power className="h-4 w-4 mr-2" />
                Deactivate
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => setShowDeleteDialog(true)}
                className="text-red-600"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Status Badge */}
      <div className="flex items-center justify-between">
        <Badge className={`border ${getStatusColor(referralData.status)} px-3 py-1`}>
          <StatusIcon className={`h-4 w-4 mr-2 ${statusInfo.color}`} />
          {referralData.status.toUpperCase()}
        </Badge>
        <span className="text-sm text-gray-500">Last updated: {referralData.referralDate}</span>
      </div>

      {/* Accept/Decline Action Buttons */}
      {referralData.status !== 'accepted' && referralData.status !== 'declined' && (
        <div className="flex gap-3">
          <Button 
            onClick={handleAccept}
            className="flex-1 h-12"
            style={{ backgroundColor: 'var(--mater-teal)' }}
          >
            <Check className="h-4 w-4 mr-2" />
            Accept Referral
          </Button>
          <Button 
            variant="outline"
            onClick={handleDecline}
            className="flex-1 h-12 border-red-200 text-red-600 hover:bg-red-50"
          >
            <X className="h-4 w-4 mr-2" />
            Decline
          </Button>
        </div>
      )}

      {/* Patient Information */}
      <Card className="p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(30, 58, 138, 0.1)' }}>
            <User className="h-6 w-6" style={{ color: 'var(--mater-blue)' }} />
          </div>
          <div>
            <h2 className="text-lg font-medium" style={{ color: 'var(--mater-blue)' }}>
              Patient Information
            </h2>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm text-gray-500">Patient Name</Label>
            {isEditing ? (
              <Input
                value={referralData.patient}
                onChange={(e) => handleInputChange('patient', e.target.value)}
                className="mt-1"
              />
            ) : (
              <p className="font-medium mt-1">{referralData.patient}</p>
            )}
          </div>
          <div>
            <Label className="text-sm text-gray-500">URN</Label>
            {isEditing ? (
              <Input
                value={referralData.urn}
                onChange={(e) => handleInputChange('urn', e.target.value)}
                className="mt-1"
              />
            ) : (
              <p className="font-medium mt-1">{referralData.urn}</p>
            )}
          </div>
          <div className="md:col-span-2">
            <Label className="text-sm text-gray-500">Email</Label>
            {isEditing ? (
              <Input
                value={referralData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="mt-1"
              />
            ) : (
              <p className="font-medium mt-1">{referralData.email}</p>
            )}
          </div>
        </div>
      </Card>

      {/* Referral Information */}
      <Card className="p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(20, 184, 166, 0.1)' }}>
            <Send className="h-6 w-6" style={{ color: 'var(--mater-teal)' }} />
          </div>
          <div>
            <h2 className="text-lg font-medium" style={{ color: 'var(--mater-blue)' }}>
              Referral Information
            </h2>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-gray-500">Service Unit</Label>
              {isEditing ? (
                <Select value={referralData.serviceUnit} onValueChange={(value) => handleInputChange('serviceUnit', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HITH">HITH</SelectItem>
                    <SelectItem value="Allied Health">Allied Health</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <p className="font-medium mt-1">{referralData.serviceUnit}</p>
              )}
            </div>
            <div>
              <Label className="text-sm text-gray-500">Primary Discipline</Label>
              {isEditing ? (
                <Select value={referralData.primaryDiscipline} onValueChange={(value) => handleInputChange('primaryDiscipline', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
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
              ) : (
                <p className="font-medium mt-1">{referralData.primaryDiscipline}</p>
              )}
            </div>
            <div>
              <Label className="text-sm text-gray-500">Referral Date</Label>
              {isEditing ? (
                <Input
                  type="date"
                  value={referralData.referralDate}
                  onChange={(e) => handleInputChange('referralDate', e.target.value)}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium mt-1">{referralData.referralDate}</p>
              )}
            </div>
            <div>
              <Label className="text-sm text-gray-500">Referral Source</Label>
              {isEditing ? (
                <Input
                  value={referralData.referralSource}
                  onChange={(e) => handleInputChange('referralSource', e.target.value)}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium mt-1">{referralData.referralSource}</p>
              )}
            </div>
            <div>
              <Label className="text-sm text-gray-500">Referrer</Label>
              {isEditing ? (
                <Input
                  value={referralData.referrer}
                  onChange={(e) => handleInputChange('referrer', e.target.value)}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium mt-1">{referralData.referrer}</p>
              )}
            </div>
            <div>
              <Label className="text-sm text-gray-500">Referred Consultant</Label>
              {isEditing ? (
                <Input
                  value={referralData.referredConsultant}
                  onChange={(e) => handleInputChange('referredConsultant', e.target.value)}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium mt-1">{referralData.referredConsultant}</p>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Clinical Information */}
      <Card className="p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
            <Building className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h2 className="text-lg font-medium" style={{ color: 'var(--mater-blue)' }}>
              Clinical Information
            </h2>
          </div>
        </div>
        
        <div className="space-y-4">
          <div>
            <Label className="text-sm text-gray-500">Inpatient Clinical Area</Label>
            {isEditing ? (
              <Input
                value={referralData.inpatientClinicalArea}
                onChange={(e) => handleInputChange('inpatientClinicalArea', e.target.value)}
                className="mt-1"
              />
            ) : (
              <p className="font-medium mt-1">{referralData.inpatientClinicalArea}</p>
            )}
          </div>
          
          <Separator />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label className="text-sm text-gray-500">Planned Transfer Date</Label>
              {isEditing ? (
                <Input
                  type="date"
                  value={referralData.plannedTransferDate}
                  onChange={(e) => handleInputChange('plannedTransferDate', e.target.value)}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium mt-1">{referralData.plannedTransferDate}</p>
              )}
            </div>
            <div>
              <Label className="text-sm text-gray-500">Hospital Admission</Label>
              {isEditing ? (
                <Input
                  type="date"
                  value={referralData.hospitalAdmissionDate}
                  onChange={(e) => handleInputChange('hospitalAdmissionDate', e.target.value)}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium mt-1">{referralData.hospitalAdmissionDate}</p>
              )}
            </div>
            <div>
              <Label className="text-sm text-gray-500">Est. Discharge Date</Label>
              {isEditing ? (
                <Input
                  type="date"
                  value={referralData.estimatedDischargeDate}
                  onChange={(e) => handleInputChange('estimatedDischargeDate', e.target.value)}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium mt-1">{referralData.estimatedDischargeDate}</p>
              )}
            </div>
          </div>
          
          <Separator />
          
          <div>
            <Label className="text-sm text-gray-500 mb-2 block">Primary Diagnosis</Label>
            {isEditing ? (
              <Textarea
                value={referralData.primaryDiagnosis}
                onChange={(e) => handleInputChange('primaryDiagnosis', e.target.value)}
                className="min-h-[80px]"
              />
            ) : (
              <p className="text-sm leading-relaxed">{referralData.primaryDiagnosis}</p>
            )}
          </div>
          
          <div>
            <Label className="text-sm text-gray-500 mb-2 block">Reason for Referral</Label>
            {isEditing ? (
              <Textarea
                value={referralData.reasonForReferral}
                onChange={(e) => handleInputChange('reasonForReferral', e.target.value)}
                className="min-h-[80px]"
              />
            ) : (
              <p className="text-sm leading-relaxed">{referralData.reasonForReferral}</p>
            )}
          </div>
          
          <div>
            <Label className="text-sm text-gray-500 mb-2 block">Comorbidities / Complications</Label>
            {isEditing ? (
              <Textarea
                value={referralData.comorbidities}
                onChange={(e) => handleInputChange('comorbidities', e.target.value)}
                className="min-h-[120px]"
              />
            ) : (
              <p className="text-sm leading-relaxed">{referralData.comorbidities}</p>
            )}
          </div>
        </div>
      </Card>

      {/* Save/Cancel buttons when editing */}
      {isEditing && (
        <div className="flex gap-3">
          <Button 
            variant="outline"
            onClick={() => setIsEditing(false)}
            className="flex-1 h-12"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSave}
            className="flex-1 h-12"
            style={{ backgroundColor: 'var(--mater-blue)' }}
          >
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Referral</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this referral? This action cannot be undone and will permanently remove all referral data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Deactivate Confirmation Dialog */}
      <AlertDialog open={showDeactivateDialog} onOpenChange={setShowDeactivateDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Deactivate Referral</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to deactivate this referral? This will mark the referral as inactive but preserve all data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeactivate}
              className="bg-orange-600 hover:bg-orange-700 text-white"
            >
              Deactivate
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}