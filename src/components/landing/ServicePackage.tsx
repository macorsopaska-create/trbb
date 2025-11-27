import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Shield } from "lucide-react";

interface ServicePackageProps {
  onGetStarted?: () => void;
}

export default function ServicePackage({ onGetStarted }: ServicePackageProps) {
  const services = [
    "Complete case investigation and documentation",
    "Direct communication with financial institutions",
    "Legal representation and lawyer fees covered",
    "Transaction tracing and evidence collection",
    "Negotiation with scammers and intermediaries",
    "Regular updates via email and Telegram",
    "Expert consultation throughout the process",
    "100% money-back guarantee if no recovery"
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[hsl(220,70%,15%)] mb-4">
            Premium Recovery Service
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            Comprehensive support to get your money back
          </p>
        </div>

        <Card className="border-2 border-[hsl(45,100%,51%)] shadow-2xl hover:shadow-3xl transition-all duration-300 relative overflow-hidden">
          {/* Premium Badge */}
          <div className="absolute top-0 right-0 bg-[hsl(45,100%,51%)] text-[hsl(220,70%,15%)] px-4 md:px-6 py-2 font-bold text-xs md:text-sm">
            PREMIUM
          </div>

          <CardHeader className="bg-gradient-to-r from-[hsl(220,70%,15%)] to-[hsl(220,60%,20%)] text-white pb-6 md:pb-8 pt-10 md:pt-12">
            <CardTitle className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">$950</div>
              <div className="text-lg md:text-xl font-normal text-gray-300">Service fee</div>
              <div className="text-sm text-gray-400 mt-2">Covers lawyers & recovery costs</div>
            </CardTitle>
          </CardHeader>

          <CardContent className="p-4 md:p-8 space-y-4 md:space-y-6">
            {/* Money-back Guarantee Badge */}
            <div className="flex justify-center -mt-10 md:-mt-12 mb-4">
              <Badge className="bg-green-500 hover:bg-green-600 text-white px-4 md:px-6 py-2 md:py-3 text-sm md:text-base shadow-lg">
                <Shield className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                100% Money-Back Guarantee
              </Badge>
            </div>

            {/* Services List */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="font-bold text-base md:text-lg text-[hsl(220,70%,15%)] mb-3 md:mb-4">What's Included:</h3>
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-2 md:gap-3">
                  <div className="bg-green-500 rounded-full p-1 flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 md:w-4 md:h-4 text-white" />
                  </div>
                  <span className="text-gray-700 text-sm md:text-base">{service}</span>
                </div>
              ))}
            </div>

            {/* Payment Information */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 md:p-4 my-4 md:my-6">
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                <span className="font-semibold text-blue-900">Payment is not required upfront.</span> First, our admin team reviews your case to confirm whether it can proceed. If your case is approved, our admin and recovery team will contact you via email and Telegram to discuss the next steps, including payment details. This fee covers lawyer fees, investigation costs, and all recovery operations necessary for your case. If the procedure is not done in 30 days we refund you Service fee 100% <span className="font-semibold text-green-700">Money-Back Guarantee</span>
              </p>
            </div>

            {/* CTA Button */}
            <div className="pt-4 md:pt-6">
              <Button 
                type="button"
                size="lg"
                onClick={(e) => {
                  e.preventDefault();
                  onGetStarted?.();
                }}
                className="w-full bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)] font-bold text-base md:text-lg py-5 md:py-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get Started Now
              </Button>
            </div>

            {/* Trust Message */}
            <p className="text-center text-xs md:text-sm text-gray-500 pt-2 md:pt-4">
              Join 500+ satisfied clients who recovered their funds
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}