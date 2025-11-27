import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  FileText, 
  Mail, 
  Phone, 
  Calendar, 
  DollarSign, 
  CheckCircle,
  Clock,
  ArrowLeft
} from "lucide-react";

interface CaseDashboardProps {
  caseId?: string;
  onBack?: () => void;
}

export default function CaseDashboard({ 
  caseId = "NRA-12345678",
  onBack 
}: CaseDashboardProps) {
  // Mock data - in real app this would come from Supabase
  const caseData = {
    id: caseId,
    status: "Under Review",
    progress: 35,
    submittedDate: "2024-01-15",
    clientName: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 000-0000",
    amountLost: "$12,500",
    scamDate: "2024-01-10",
    description: "Lost money through refund scam involving fake investment platform...",
    uploadedFiles: [
      "transaction_receipt.pdf",
      "email_correspondence.pdf",
      "bank_statement.pdf"
    ],
    nextSteps: [
      {
        title: "Case Review Completed",
        date: "2024-01-16",
        completed: true
      },
      {
        title: "Financial Institution Contact",
        date: "2024-01-20",
        completed: true
      },
      {
        title: "Evidence Analysis",
        date: "In Progress",
        completed: false
      },
      {
        title: "Recovery Initiation",
        date: "Pending",
        completed: false
      }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Under Review":
        return "bg-blue-100 text-blue-700";
      case "In Progress":
        return "bg-yellow-100 text-yellow-700";
      case "Completed":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          {onBack && (
            <Button
              variant="ghost"
              onClick={onBack}
              className="mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          )}
          <h1 className="text-3xl font-bold text-[hsl(220,70%,15%)]">
            Case Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Track your recovery case progress and details
          </p>
        </div>

        {/* Case Status Card */}
        <Card className="mb-6 border-2 border-[hsl(45,100%,51%)]">
          <CardHeader className="bg-gradient-to-r from-[hsl(220,70%,15%)] to-[hsl(220,60%,20%)] text-white">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl mb-2">Case #{caseData.id}</CardTitle>
                <Badge className={getStatusColor(caseData.status)}>
                  {caseData.status}
                </Badge>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-300">Submitted</p>
                <p className="font-semibold">{caseData.submittedDate}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold text-[hsl(220,70%,15%)]">
                    Recovery Progress
                  </span>
                  <span className="text-sm font-semibold text-[hsl(45,100%,51%)]">
                    {caseData.progress}%
                  </span>
                </div>
                <Progress value={caseData.progress} className="h-3" />
              </div>
              <p className="text-sm text-gray-600">
                Our team is actively working on your case. You'll receive updates as we make progress.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-[hsl(220,70%,15%)]">
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[hsl(220,70%,15%)] rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[hsl(45,100%,51%)]" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-semibold text-[hsl(220,70%,15%)]">{caseData.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[hsl(220,70%,15%)] rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[hsl(45,100%,51%)]" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-semibold text-[hsl(220,70%,15%)]">{caseData.phone}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Scam Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-[hsl(220,70%,15%)]">
                Scam Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[hsl(220,70%,15%)] rounded-full flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-[hsl(45,100%,51%)]" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Amount Lost</p>
                  <p className="font-semibold text-[hsl(220,70%,15%)] text-lg">{caseData.amountLost}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[hsl(220,70%,15%)] rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-[hsl(45,100%,51%)]" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date of Scam</p>
                  <p className="font-semibold text-[hsl(220,70%,15%)]">{caseData.scamDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-xl text-[hsl(220,70%,15%)]">
                Case Description
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">{caseData.description}</p>
            </CardContent>
          </Card>

          {/* Uploaded Files */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-[hsl(220,70%,15%)]">
                Uploaded Evidence
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {caseData.uploadedFiles.map((file, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <FileText className="w-5 h-5 text-[hsl(45,100%,51%)]" />
                  <span className="text-sm text-gray-700">{file}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Next Steps Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-[hsl(220,70%,15%)]">
                Next Steps
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {caseData.nextSteps.map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      step.completed 
                        ? 'bg-green-100' 
                        : 'bg-gray-100'
                    }`}>
                      {step.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <Clock className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`font-semibold ${
                        step.completed 
                          ? 'text-[hsl(220,70%,15%)]' 
                          : 'text-gray-500'
                      }`}>
                        {step.title}
                      </p>
                      <p className="text-sm text-gray-600">{step.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
