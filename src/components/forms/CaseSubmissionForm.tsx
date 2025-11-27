import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/components/ui/use-toast";
import { Upload, ArrowLeft, ArrowRight, CheckCircle, Mail, Send } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { casesAPI } from "@/lib/supabase";

interface CaseSubmissionFormProps {
  onSubmit?: () => void;
  onCancel?: () => void;
}

export default function CaseSubmissionForm({ onSubmit, onCancel }: CaseSubmissionFormProps) {
  const [step, setStep] = useState(1);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [generatedCaseId, setGeneratedCaseId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  // Form data
  const [personalInfo, setPersonalInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
    telegram: ""
  });

  const [scamDetails, setScamDetails] = useState({
    amountLost: "",
    dateOfScam: "",
    scammerContact: "",
    description: ""
  });

  const [files, setFiles] = useState<File[]>([]);

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const validateStep1 = () => {
    if (!personalInfo.fullName || !personalInfo.email || !personalInfo.phone || !personalInfo.telegram) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!scamDetails.amountLost || !scamDetails.dateOfScam || !scamDetails.description) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Generate a case ID
      const caseId = `NRA-${Date.now().toString().slice(-8)}`;
      
      // Save to database
      const { error } = await casesAPI.create({
        id: caseId,
        client_name: personalInfo.fullName,
        email: personalInfo.email,
        phone: personalInfo.phone,
        telegram_username: personalInfo.telegram,
        amount_lost: parseFloat(scamDetails.amountLost),
        date_of_scam: scamDetails.dateOfScam,
        scammer_contact: scamDetails.scammerContact || null,
        description: scamDetails.description
      });

      if (error) {
        console.error("Error creating case:", error);
        toast({
          title: "Error",
          description: "Failed to submit case. Please try again.",
          variant: "destructive"
        });
        return;
      }

      setGeneratedCaseId(caseId);
      setShowSuccessDialog(true);
      
      toast({
        title: "Success",
        description: "Your case has been submitted successfully!"
      });
    } catch (err) {
      console.error("Unexpected error:", err);
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseDialog = () => {
    setShowSuccessDialog(false);
    onSubmit?.();
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-4 sm:py-6 md:py-12 px-3 sm:px-4">
        <div className="container mx-auto max-w-3xl">
          <Card className="border-2 shadow-xl">
            <CardHeader className="bg-[hsl(220,70%,15%)] text-white p-3 sm:p-4 md:p-6">
              <CardTitle className="text-lg sm:text-xl md:text-2xl">Submit Your Case</CardTitle>
              <div className="mt-3 sm:mt-4">
                <Progress value={progress} className="h-2" />
                <p className="text-xs sm:text-sm text-gray-300 mt-2">Step {step} of {totalSteps}</p>
              </div>
            </CardHeader>

            <CardContent className="p-3 sm:p-4 md:p-6 lg:p-8">
              {/* Step 1: Personal Information */}
              {step === 1 && (
                <div className="space-y-4 sm:space-y-6">
                  <h3 className="text-lg sm:text-xl font-bold text-[hsl(220,70%,15%)] mb-4">
                    Personal Information
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-sm">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={personalInfo.fullName}
                      onChange={(e) => setPersonalInfo({...personalInfo, fullName: e.target.value})}
                      placeholder="John Doe"
                      className="text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={personalInfo.email}
                      onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
                      placeholder="john@example.com"
                      className="text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={personalInfo.phone}
                      onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
                      placeholder="+1 (555) 000-0000"
                      className="text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telegram" className="text-sm">Telegram Username *</Label>
                    <Input
                      id="telegram"
                      value={personalInfo.telegram}
                      onChange={(e) => setPersonalInfo({...personalInfo, telegram: e.target.value})}
                      placeholder="@username"
                      className="text-sm"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Scam Details */}
              {step === 2 && (
                <div className="space-y-4 sm:space-y-6">
                  <h3 className="text-lg sm:text-xl font-bold text-[hsl(220,70%,15%)] mb-4">
                    Scam Details
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="amountLost" className="text-sm">Amount Lost (USD) *</Label>
                    <Input
                      id="amountLost"
                      type="number"
                      value={scamDetails.amountLost}
                      onChange={(e) => setScamDetails({...scamDetails, amountLost: e.target.value})}
                      placeholder="10000"
                      className="text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateOfScam" className="text-sm">Date of Scam *</Label>
                    <Input
                      id="dateOfScam"
                      type="date"
                      value={scamDetails.dateOfScam}
                      onChange={(e) => setScamDetails({...scamDetails, dateOfScam: e.target.value})}
                      className="text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="scammerContact" className="text-sm">Scammer Contact Information</Label>
                    <Input
                      id="scammerContact"
                      value={scamDetails.scammerContact}
                      onChange={(e) => setScamDetails({...scamDetails, scammerContact: e.target.value})}
                      placeholder="Email, phone, or other contact details"
                      className="text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm">Detailed Description *</Label>
                    <Textarea
                      id="description"
                      value={scamDetails.description}
                      onChange={(e) => setScamDetails({...scamDetails, description: e.target.value})}
                      placeholder="Please describe what happened, how you were contacted, and any other relevant details..."
                      rows={5}
                      className="text-sm"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Evidence Upload */}
              {step === 3 && (
                <div className="space-y-4 sm:space-y-6">
                  <h3 className="text-lg sm:text-xl font-bold text-[hsl(220,70%,15%)] mb-4">
                    Upload Evidence
                  </h3>

                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 md:p-8 text-center hover:border-[hsl(45,100%,51%)] transition-colors duration-300">
                    <Upload className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-3 sm:mb-4" />
                    <Label htmlFor="fileUpload" className="cursor-pointer">
                      <span className="text-[hsl(45,100%,51%)] font-semibold hover:underline text-sm sm:text-base">
                        Click to upload
                      </span>
                      <span className="text-gray-600 text-sm sm:text-base"> or drag and drop</span>
                    </Label>
                    <p className="text-xs sm:text-sm text-gray-500 mt-2">
                      Transaction receipts, screenshots, emails, or any relevant documents
                    </p>
                    <Input
                      id="fileUpload"
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </div>

                  {files.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-semibold text-[hsl(220,70%,15%)] text-sm sm:text-base">
                        Uploaded Files ({files.length})
                      </h4>
                      {files.map((file, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 sm:p-3 bg-gray-50 rounded-lg">
                          <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
                          <span className="text-xs sm:text-sm text-gray-700 truncate">{file.name}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-gray-600">
                    Note: You can skip this step and upload documents later.
                  </p>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 sm:gap-0 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t">
                <div className="w-full sm:w-auto">
                  {step > 1 && (
                    <Button
                      variant="outline"
                      onClick={handleBack}
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                  )}
                  {step === 1 && onCancel && (
                    <Button
                      variant="outline"
                      onClick={onCancel}
                      className="w-full sm:w-auto"
                    >
                      Cancel
                    </Button>
                  )}
                </div>

                <div className="w-full sm:w-auto">
                  {step < totalSteps ? (
                    <Button
                      onClick={handleNext}
                      className="w-full sm:w-auto bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)]"
                    >
                      Next
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="w-full sm:w-auto bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)]"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Case"}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="w-[95vw] max-w-md mx-auto p-4 sm:p-6">
          <DialogHeader>
            <div className="flex justify-center mb-3 sm:mb-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
              </div>
            </div>
            <DialogTitle className="text-center text-lg sm:text-xl md:text-2xl">Case Submitted Successfully!</DialogTitle>
            <DialogDescription className="text-center space-y-3 sm:space-y-4 pt-3 sm:pt-4">
              <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                <p className="text-xs sm:text-sm text-gray-600 mb-1 sm:mb-2">Your Case ID:</p>
                <p className="text-base sm:text-lg md:text-xl font-bold text-[hsl(220,70%,15%)]">{generatedCaseId}</p>
              </div>
              
              <div className="space-y-2 sm:space-y-3 text-left">
                <div className="flex items-start gap-2 sm:gap-3">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(45,100%,51%)] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm sm:text-base">Email Confirmation</p>
                    <p className="text-xs sm:text-sm text-gray-600">
                      We've sent a confirmation to <span className="font-medium break-all">{personalInfo.email}</span>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2 sm:gap-3">
                  <Send className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(45,100%,51%)] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm sm:text-base">Telegram Contact</p>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Our admin will contact you on <span className="font-medium">{personalInfo.telegram}</span> within 24 hours
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mt-3 sm:mt-4">
                <p className="text-xs sm:text-sm text-blue-900">
                  <strong>What's Next?</strong><br />
                  Our recovery team will review your case within 24 hours and contact you directly via email and Telegram with the next steps. Keep an eye on your Telegram for updates!
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 sm:p-4 mt-2 sm:mt-3">
                <p className="text-xs sm:text-sm text-amber-900">
                  <strong>Important:</strong> Make sure your Telegram username is correct and that you can receive messages. Our admin will reach out to you there for all case updates.
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex justify-center mt-3 sm:mt-4">
            <Button
              onClick={handleCloseDialog}
              className="w-full sm:w-auto bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)]"
            >
              Back to Home
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}