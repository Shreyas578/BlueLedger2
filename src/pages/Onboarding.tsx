import { useState } from "react";
import React from "react";
import Navbar from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Building, 
  Shield, 
  Upload, 
  CheckCircle, 
  FileText, 
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner";
import nccrBadge from "@/assets/nccr-badge.png";

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Company Information
    companyName: "",
    cin: "",
    gst: "",
    pan: "",
    registrationAddress: "",
    businessAddress: "",
    companyType: "",
    establishmentYear: "",
    
    // Authorized Representative
    representativeName: "",
    designation: "",
    email: "",
    phone: "",
    
    // Bank Details
    bankName: "",
    accountNumber: "",
    ifscCode: "",
    accountType: "",
    
    // Documents
    documents: {
      rocCertificate: null,
      gstCertificate: null,
      panCard: null,
      bankStatement: null,
      addressProof: null
    }
  });

  const steps = [
    {
      title: "Company Information",
      description: "Basic company details and registration information",
      icon: Building
    },
    {
      title: "Authorized Representative", 
      description: "Details of the person authorized to trade on behalf of company",
      icon: User
    },
    {
      title: "Banking Information",
      description: "Bank account details for payment processing",
      icon: CreditCard
    },
    {
      title: "Document Upload",
      description: "Upload required legal documents for verification",
      icon: FileText
    },
    {
      title: "Review & Submit",
      description: "Review all information before submission",
      icon: CheckCircle
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (documentType: string, file: File | null) => {
    setFormData(prev => ({
      ...prev,
      documents: {
        ...prev.documents,
        [documentType]: file
      }
    }));
    if (file) {
      toast.success(`${documentType} uploaded successfully`);
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    toast.success("Application submitted successfully! We will review your documents and notify you within 3-5 business days.", {
      duration: 5000,
      action: {
        label: "Track Status",
        onClick: () => toast.info("Application tracking coming soon")
      }
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="companyName">Company Name *</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value)}
                  placeholder="Acme Corporation Pvt. Ltd."
                />
              </div>
              <div>
                <Label htmlFor="cin">CIN Number *</Label>
                <Input
                  id="cin"
                  value={formData.cin}
                  onChange={(e) => handleInputChange('cin', e.target.value)}
                  placeholder="U12345KA2020PTC123456"
                />
              </div>
              <div>
                <Label htmlFor="gst">GST Number *</Label>
                <Input
                  id="gst"
                  value={formData.gst}
                  onChange={(e) => handleInputChange('gst', e.target.value)}
                  placeholder="29ABCDE1234F1Z5"
                />
              </div>
              <div>
                <Label htmlFor="pan">PAN Number *</Label>
                <Input
                  id="pan"
                  value={formData.pan}
                  onChange={(e) => handleInputChange('pan', e.target.value)}
                  placeholder="ABCDE1234F"
                />
              </div>
              <div>
                <Label htmlFor="companyType">Company Type *</Label>
                <Input
                  id="companyType"
                  value={formData.companyType}
                  onChange={(e) => handleInputChange('companyType', e.target.value)}
                  placeholder="Private Limited Company"
                />
              </div>
              <div>
                <Label htmlFor="establishmentYear">Year of Establishment *</Label>
                <Input
                  id="establishmentYear"
                  value={formData.establishmentYear}
                  onChange={(e) => handleInputChange('establishmentYear', e.target.value)}
                  placeholder="2020"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="registrationAddress">Registered Address *</Label>
              <Textarea
                id="registrationAddress"
                value={formData.registrationAddress}
                onChange={(e) => handleInputChange('registrationAddress', e.target.value)}
                placeholder="Complete registered address as per ROC"
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="businessAddress">Business Address</Label>
              <Textarea
                id="businessAddress"
                value={formData.businessAddress}
                onChange={(e) => handleInputChange('businessAddress', e.target.value)}
                placeholder="Current business address (if different from registered address)"
                rows={3}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="representativeName">Full Name *</Label>
                <Input
                  id="representativeName"
                  value={formData.representativeName}
                  onChange={(e) => handleInputChange('representativeName', e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <Label htmlFor="designation">Designation *</Label>
                <Input
                  id="designation"
                  value={formData.designation}
                  onChange={(e) => handleInputChange('designation', e.target.value)}
                  placeholder="Chief Executive Officer"
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="john.doe@company.com"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+91 9876543210"
                />
              </div>
            </div>
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-2">Important Note</h4>
                  <p className="text-sm text-muted-foreground">
                    The authorized representative will have full access to trade carbon credits on behalf of the company. 
                    Please ensure this person is authorized by the board of directors and has the necessary permissions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bankName">Bank Name *</Label>
                <Input
                  id="bankName"
                  value={formData.bankName}
                  onChange={(e) => handleInputChange('bankName', e.target.value)}
                  placeholder="State Bank of India"
                />
              </div>
              <div>
                <Label htmlFor="accountNumber">Account Number *</Label>
                <Input
                  id="accountNumber"
                  value={formData.accountNumber}
                  onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                  placeholder="123456789012"
                />
              </div>
              <div>
                <Label htmlFor="ifscCode">IFSC Code *</Label>
                <Input
                  id="ifscCode"
                  value={formData.ifscCode}
                  onChange={(e) => handleInputChange('ifscCode', e.target.value)}
                  placeholder="SBIN0001234"
                />
              </div>
              <div>
                <Label htmlFor="accountType">Account Type *</Label>
                <Input
                  id="accountType"
                  value={formData.accountType}
                  onChange={(e) => handleInputChange('accountType', e.target.value)}
                  placeholder="Current Account"
                />
              </div>
            </div>
            <div className="bg-success-light rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Shield className="w-5 h-5 text-success mt-0.5" />
                <div>
                  <h4 className="font-semibold text-success mb-2">Secure Banking</h4>
                  <p className="text-sm text-success">
                    All banking information is encrypted and stored securely. We use bank-grade security measures 
                    to protect your financial data and comply with RBI guidelines.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        const documentRequirements = [
          { key: 'rocCertificate', label: 'ROC Certificate', required: true },
          { key: 'gstCertificate', label: 'GST Registration Certificate', required: true },
          { key: 'panCard', label: 'Company PAN Card', required: true },
          { key: 'bankStatement', label: 'Bank Statement (Last 3 months)', required: true },
          { key: 'addressProof', label: 'Address Proof', required: false }
        ];

        return (
          <div className="space-y-6">
            <div className="bg-muted rounded-lg p-4 mb-6">
              <h4 className="font-semibold mb-2">Document Requirements</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• All documents must be in PDF format</li>
                <li>• File size should not exceed 5MB per document</li>
                <li>• Documents should be clear and legible</li>
                <li>• Self-attested copies are acceptable</li>
              </ul>
            </div>

            {documentRequirements.map((doc) => (
              <div key={doc.key} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <Label className="font-medium">{doc.label}</Label>
                    {doc.required && <Badge variant="destructive" className="text-xs">Required</Badge>}
                  </div>
                  {formData.documents[doc.key as keyof typeof formData.documents] && (
                    <CheckCircle className="w-5 h-5 text-success" />
                  )}
                </div>
                <div className="flex items-center space-x-4">
                  <Input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => handleFileUpload(doc.key, e.target.files?.[0] || null)}
                    className="flex-1"
                  />
                  <Button variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload
                  </Button>
                </div>
              </div>
            ))}
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <img src={nccrBadge} alt="NCCR" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Review Your Application</h3>
              <p className="text-muted-foreground">
                Please review all the information before submitting your application for KYC verification.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <Building className="w-5 h-5" />
                    <span>Company Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div><strong>Name:</strong> {formData.companyName || 'Not provided'}</div>
                  <div><strong>CIN:</strong> {formData.cin || 'Not provided'}</div>
                  <div><strong>GST:</strong> {formData.gst || 'Not provided'}</div>
                  <div><strong>Type:</strong> {formData.companyType || 'Not provided'}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <User className="w-5 h-5" />
                    <span>Representative</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div><strong>Name:</strong> {formData.representativeName || 'Not provided'}</div>
                  <div><strong>Designation:</strong> {formData.designation || 'Not provided'}</div>
                  <div><strong>Email:</strong> {formData.email || 'Not provided'}</div>
                  <div><strong>Phone:</strong> {formData.phone || 'Not provided'}</div>
                </CardContent>
              </Card>
            </div>

            <div className="bg-accent-light rounded-lg p-6 text-center">
              <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Ready to Submit</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Your application will be reviewed by our KYC team within 3-5 business days. 
                You will receive email notifications about the status updates.
              </p>
              <Button variant="government" size="lg" onClick={handleSubmit}>
                Submit Application
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <div className="bg-gradient-hero text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Company Registration</h1>
          <p className="text-xl text-gray-200 mb-6">
            Register your company to start trading NCCR-certified carbon credits
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Badge className="bg-success text-white">
              <Shield className="w-3 h-3 mr-1" />
              Secure KYC Process
            </Badge>
            <Badge className="bg-accent text-white">
              <CheckCircle className="w-3 h-3 mr-1" />
              Government Verified
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const stepNumber = index + 1;
              const isActive = stepNumber === currentStep;
              const isCompleted = stepNumber < currentStep;

              return (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div className={`
                    flex items-center justify-center w-12 h-12 rounded-full mb-2 transition-colors
                    ${isActive ? 'bg-primary text-white' : isCompleted ? 'bg-success text-white' : 'bg-muted text-muted-foreground'}
                  `}>
                    {isCompleted ? <CheckCircle className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                  </div>
                  <div className="text-center">
                    <div className={`text-sm font-medium ${isActive ? 'text-primary' : isCompleted ? 'text-success' : 'text-muted-foreground'}`}>
                      {step.title}
                    </div>
                    <div className="text-xs text-muted-foreground hidden md:block mt-1">
                      {step.description}
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`hidden md:block absolute h-0.5 w-20 mt-6 ml-20 ${
                      isCompleted ? 'bg-success' : 'bg-muted'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              {React.createElement(steps[currentStep - 1].icon, { className: "w-6 h-6" })}
              <span>{steps[currentStep - 1].title}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {renderStepContent()}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          {currentStep < steps.length ? (
            <Button variant="government" onClick={handleNext}>
              Next Step
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;