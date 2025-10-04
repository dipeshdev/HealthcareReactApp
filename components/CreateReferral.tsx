import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, X, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { toast } from "sonner@2.0.3";

interface CreateReferralProps {
  onBack: () => void;
  initialPatientName?: string | null;
  initialDraftData?: any | null;
}

export default function CreateReferral({ onBack, initialPatientName, initialDraftData }: CreateReferralProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1 - Mandatory fields
    patient: initialDraftData?.patient || initialPatientName || "",
    serviceUnit: initialDraftData?.serviceUnit || "",
    referralDate: initialDraftData?.referralDate ? new Date(initialDraftData.referralDate) : new Date(),
    referralSource: initialDraftData?.referralSource || "",
    referrer: initialDraftData?.referrer || "",
    primaryDiscipline: initialDraftData?.discipline || "",
    
    // Step 2 - Additional details
    referredConsultant: "",
    inpatientClinicalArea: "",
    plannedTransferDate: null as Date | null,
    hospitalAdmissionDate: null as Date | null,
    estimatedDischargeDate: null as Date | null,
    primaryDiagnosis: "",
    reasonForReferral: "",
    comorbidities: ""
  });

  const [errors, setErrors] = useState<string[]>([]);
  
  // Note: In a real app, you would install date-fns. For this demo, we'll use a simple formatter
  const format = (date: Date | null, formatStr: string) => {
    if (!date) return "";
    return date.toLocaleDateString();
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field if it exists
    if (errors.includes(field)) {
      setErrors(prev => prev.filter(error => error !== field));
    }
  };

  const validateStep1 = () => {
    const requiredFields = [
      'patient', 'serviceUnit', 'referralSource', 'referrer', 'primaryDiscipline'
    ];
    
    const newErrors: string[] = [];
    requiredFields.forEach(field => {
      if (!formData[field as keyof typeof formData]) {
        newErrors.push(field);
      }
    });
    
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (validateStep1()) {
        setCurrentStep(2);
        // Save as draft
        toast.success("Referral saved as draft");
      } else {
        toast.error("Please fill in all mandatory fields");
      }
    }
  };

  const handleSubmit = () => {
    // Create the referral
    toast.success("Referral created successfully!");
    onBack();
  };

  const handleSaveDraft = () => {
    toast.success("Draft saved successfully");
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "";
    return format(date, "PPP");
  };

  const isFieldRequired = (field: string) => {
    const requiredFields = ['patient', 'serviceUnit', 'referralSource', 'referrer', 'primaryDiscipline'];
    return requiredFields.includes(field);
  };

  const getFieldError = (field: string) => {
    return errors.includes(field);
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onBack}
          className="p-2 touch-target"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-xl" style={{ color: 'var(--mater-blue)' }}>Create Referral</h1>
          <p className="text-sm text-gray-600">Step {currentStep} of 2</p>
        </div>
      </div>

      {/* Progress indicator - Centered below title */}
      <div className="flex items-center justify-center">
        <div className="flex items-center space-x-2 max-w-[280px] w-full">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            currentStep >= 1 ? 'text-white' : 'text-gray-500'
          }`} style={{ 
            backgroundColor: currentStep >= 1 ? 'var(--mater-teal)' : '#e5e7eb' 
          }}>
            {currentStep > 1 ? <Check className="h-4 w-4" /> : '1'}
          </div>
          <div className={`flex-1 h-1 rounded ${
            currentStep >= 2 ? 'bg-mater-teal' : 'bg-gray-200'
          }`} style={{ 
            backgroundColor: currentStep >= 2 ? 'var(--mater-teal)' : '#e5e7eb' 
          }} />
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            currentStep >= 2 ? 'text-white' : 'text-gray-500'
          }`} style={{ 
            backgroundColor: currentStep >= 2 ? 'var(--mater-teal)' : '#e5e7eb' 
          }}>
            2
          </div>
        </div>
      </div>

      {currentStep === 1 && (
        <Card className="p-6 space-y-6">
          <h2 className="text-lg font-medium" style={{ color: 'var(--mater-blue)' }}>
            Basic Information
          </h2>
          
          {/* Patient Field - Changed to text input like Referrer */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              Patient {isFieldRequired('patient') && <span className="text-red-500">*</span>}
            </Label>
            <Input
              value={formData.patient}
              onChange={(e) => handleInputChange('patient', e.target.value)}
              placeholder="Enter patient name"
              className={`h-12 ${getFieldError('patient') ? 'border-red-500' : ''}`}
            />
            {getFieldError('patient') && (
              <p className="text-sm text-red-500">Patient is required</p>
            )}
          </div>

          {/* Service Unit */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              Service Unit {isFieldRequired('serviceUnit') && <span className="text-red-500">*</span>}
            </Label>
            <Select value={formData.serviceUnit} onValueChange={(value) => handleInputChange('serviceUnit', value)}>
              <SelectTrigger className={`h-12 ${getFieldError('serviceUnit') ? 'border-red-500' : ''}`}>
                <SelectValue placeholder="Select service unit" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="HITH">HITH</SelectItem>
                <SelectItem value="Allied Health">Allied Health</SelectItem>
              </SelectContent>
            </Select>
            {getFieldError('serviceUnit') && (
              <p className="text-sm text-red-500">Service Unit is required</p>
            )}
          </div>

          {/* Referral Date - Now editable */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              Referral Date {isFieldRequired('referralDate') && <span className="text-red-500">*</span>}
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full h-12 justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formatDate(formData.referralDate)}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={formData.referralDate}
                  onSelect={(date) => handleInputChange('referralDate', date || new Date())}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Referral Source */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              Referral Source {isFieldRequired('referralSource') && <span className="text-red-500">*</span>}
            </Label>
            <Input
              value={formData.referralSource}
              onChange={(e) => handleInputChange('referralSource', e.target.value)}
              placeholder="Enter referral source"
              className={`h-12 ${getFieldError('referralSource') ? 'border-red-500' : ''}`}
            />
            {getFieldError('referralSource') && (
              <p className="text-sm text-red-500">Referral Source is required</p>
            )}
          </div>

          {/* Referrer */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              Referrer {isFieldRequired('referrer') && <span className="text-red-500">*</span>}
            </Label>
            <Input
              value={formData.referrer}
              onChange={(e) => handleInputChange('referrer', e.target.value)}
              placeholder="Enter referrer name"
              className={`h-12 ${getFieldError('referrer') ? 'border-red-500' : ''}`}
            />
            {getFieldError('referrer') && (
              <p className="text-sm text-red-500">Referrer is required</p>
            )}
          </div>

          {/* Primary Discipline */}
          <div className="space-y-2">
            <Label className="flex items-center gap-1">
              Primary Discipline {isFieldRequired('primaryDiscipline') && <span className="text-red-500">*</span>}
            </Label>
            <Select value={formData.primaryDiscipline} onValueChange={(value) => handleInputChange('primaryDiscipline', value)}>
              <SelectTrigger className={`h-12 ${getFieldError('primaryDiscipline') ? 'border-red-500' : ''}`}>
                <SelectValue placeholder="Select primary discipline" />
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
            {getFieldError('primaryDiscipline') && (
              <p className="text-sm text-red-500">Primary Discipline is required</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button 
              variant="outline" 
              onClick={handleSaveDraft}
              className="flex-1 h-12"
            >
              Save Draft
            </Button>
            <Button 
              onClick={handleNext}
              className="flex-1 h-12 hover:opacity-90 transition-opacity"
              style={{ backgroundColor: 'var(--mater-blue)' }}
            >
              Next
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </Card>
      )}

      {currentStep === 2 && (
        <Card className="p-6 space-y-6">
          <h2 className="text-lg font-medium" style={{ color: 'var(--mater-blue)' }}>
            Additional Details
          </h2>

          {/* Referred Consultant */}
          <div className="space-y-2">
            <Label>Referred Consultant</Label>
            <Input
              value={formData.referredConsultant}
              onChange={(e) => handleInputChange('referredConsultant', e.target.value)}
              placeholder="Enter consultant name"
              className="h-12"
            />
          </div>

          {/* Inpatient Clinical Area */}
          <div className="space-y-2">
            <Label>Inpatient Hospital Clinical Area</Label>
            <Input
              value={formData.inpatientClinicalArea}
              onChange={(e) => handleInputChange('inpatientClinicalArea', e.target.value)}
              placeholder="Enter clinical area"
              className="h-12"
            />
          </div>

          {/* Planned Transfer Date */}
          <div className="space-y-2">
            <Label>Planned Transfer to HITH Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full h-12 justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formatDate(formData.plannedTransferDate) || "Select date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={formData.plannedTransferDate}
                  onSelect={(date) => handleInputChange('plannedTransferDate', date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Hospital Admission Date */}
          <div className="space-y-2">
            <Label>Hospital Admission Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full h-12 justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formatDate(formData.hospitalAdmissionDate) || "Select date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={formData.hospitalAdmissionDate}
                  onSelect={(date) => handleInputChange('hospitalAdmissionDate', date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Estimated Discharge Date */}
          <div className="space-y-2">
            <Label>Estimated Discharge Date from HITH</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full h-12 justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formatDate(formData.estimatedDischargeDate) || "Select date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={formData.estimatedDischargeDate}
                  onSelect={(date) => handleInputChange('estimatedDischargeDate', date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Primary Diagnosis */}
          <div className="space-y-2">
            <Label>Primary Diagnosis</Label>
            <Textarea
              value={formData.primaryDiagnosis}
              onChange={(e) => handleInputChange('primaryDiagnosis', e.target.value)}
              placeholder="Enter primary diagnosis"
              className="min-h-[80px]"
            />
          </div>

          {/* Reason for Referral */}
          <div className="space-y-2">
            <Label>Reason for Referral</Label>
            <Textarea
              value={formData.reasonForReferral}
              onChange={(e) => handleInputChange('reasonForReferral', e.target.value)}
              placeholder="Enter reason for referral"
              className="min-h-[80px]"
            />
          </div>

          {/* Comorbidities */}
          <div className="space-y-2">
            <Label>Comorbidities / Complications (including recent medical history)</Label>
            <Textarea
              value={formData.comorbidities}
              onChange={(e) => handleInputChange('comorbidities', e.target.value)}
              placeholder="Enter comorbidities and complications"
              className="min-h-[120px]"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button 
              variant="outline" 
              onClick={() => setCurrentStep(1)}
              className="flex-1 h-12"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button 
              onClick={handleSubmit}
              className="flex-1 h-12 hover:opacity-90 transition-opacity"
              style={{ backgroundColor: 'var(--mater-teal)' }}
            >
              <Check className="h-4 w-4 mr-2" />
              Submit Referral
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}