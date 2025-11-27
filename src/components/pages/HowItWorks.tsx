import { Shield, ArrowLeft, FileText, Search, DollarSign, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

export default function HowItWorks() {
  const navigate = useNavigate();

  const steps = [
    {
      icon: FileText,
      title: "1. Submit Your Case",
      description: "Fill out our secure form with details about your scam, including your Telegram username. Upload evidence and documentation to help us understand your situation."
    },
    {
      icon: Search,
      title: "2. Case Review",
      description: "Our admin team reviews your case to confirm whether it can proceed. If approved, our admin and recovery team will contact you via email and Telegram to discuss the next steps, including payment details."
    },
    {
      icon: DollarSign,
      title: "3. Recovery Process",
      description: "We work with financial institutions and authorities to trace and recover your funds. This fee covers lawyer fees, investigation costs, and all recovery operations necessary for your case. Regular updates sent via email and Telegram."
    },
    {
      icon: CheckCircle,
      title: "4. Payment & Closure",
      description: "Once recovered, funds are returned to you. 100% Money-Back Guarantee - if the procedure is not completed within 30 days, we refund your service fee in full."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto max-w-6xl px-3 sm:px-4 py-6 sm:py-8 md:py-12">
        <Button
          variant="ghost"
          onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); navigate("/"); }}
          className="mb-4 sm:mb-6 md:mb-8"
          size="sm"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8 mb-6 sm:mb-8">
          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <Shield className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-[hsl(45,100%,51%)]" />
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[hsl(220,70%,15%)]">How It Works</h1>
          </div>

          <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 sm:mb-8">
            Our proven 4-step process has helped over 500 clients recover their funds from refund scams. Here's exactly how we help you get your money back:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {steps.map((step, index) => (
              <Card key={index} className="border-2 hover:border-[hsl(45,100%,51%)] transition-all">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="bg-[hsl(45,100%,51%)] p-2 sm:p-3 rounded-lg flex-shrink-0">
                      <step.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[hsl(220,70%,15%)]" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg md:text-xl font-bold text-[hsl(220,70%,15%)] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-amber-50 rounded-lg border-2 border-[hsl(45,100%,51%)]">
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-[hsl(220,70%,15%)] mb-3">
              Why Our Process Works
            </h3>
            <ul className="space-y-2 text-sm sm:text-base text-gray-700">
              <li>✓ <strong>Expert Analysis:</strong> Our team has years of experience in financial fraud recovery</li>
              <li>✓ <strong>Global Network:</strong> We work with international agencies to track funds across borders</li>
              <li>✓ <strong>Legal Support:</strong> We handle all legal procedures and documentation</li>
              <li>✓ <strong>Direct Communication:</strong> You're updated via email and Telegram at every stage</li>
              <li>✓ <strong>Case Review First:</strong> We review and approve your case before discussing payment</li>
            </ul>
          </div>

          <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-[hsl(220,70%,15%)] mb-3">
              Payment & Money-Back Guarantee
            </h3>
            <p className="text-sm sm:text-base text-gray-700 mb-4">
              <strong>Payment is not required upfront.</strong> First, our admin team reviews your case to confirm whether it can proceed. If your case is approved, our admin and recovery team will contact you via email and Telegram to discuss the next steps, including payment details.
            </p>
            <p className="text-sm sm:text-base text-gray-700 mb-4">
              Our $950 service fee covers:
            </p>
            <ul className="space-y-2 text-sm sm:text-base text-gray-700 mb-4">
              <li>• <strong>Lawyer Fees:</strong> Legal representation and documentation</li>
              <li>• <strong>Investigation Costs:</strong> Transaction tracing and evidence collection</li>
              <li>• <strong>Recovery Operations:</strong> All necessary procedures for your case</li>
            </ul>
            <div className="bg-green-50 border-2 border-green-300 p-3 sm:p-4 rounded-lg">
              <p className="text-sm sm:text-base text-gray-800 font-semibold">
                ✓ <strong>100% Money-Back Guarantee:</strong> If the recovery procedure is not completed within 30 days, we refund your service fee in full.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}