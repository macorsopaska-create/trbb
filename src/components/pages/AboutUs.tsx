import { Shield, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto max-w-4xl px-3 sm:px-4 py-6 sm:py-8 md:py-12">
        <Button
          variant="ghost"
          onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); navigate("/"); }}
          className="mb-4 sm:mb-6 md:mb-8"
          size="sm"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8">
          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <Shield className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-[hsl(45,100%,51%)]" />
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[hsl(220,70%,15%)]">About Us</h1>
          </div>

          <div className="space-y-4 sm:space-y-6 text-gray-700 leading-relaxed">
            <p className="text-sm sm:text-base md:text-lg">
              Welcome to <strong>National Recovery Advocates (NRA)</strong>, your trusted partner in recovering funds lost to refund scams.
            </p>

            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[hsl(220,70%,15%)] mb-2 sm:mb-3">Our Mission</h2>
              <p className="text-sm sm:text-base">
                We are dedicated to helping victims of refund scams recover their hard-earned money. With over 500+ successful cases and $2.5M+ recovered, we have the expertise and determination to fight for your rights.
              </p>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[hsl(220,70%,15%)] mb-2 sm:mb-3">Why Choose Us?</h2>
              <ul className="list-disc list-inside space-y-2 text-sm sm:text-base">
                <li><strong>85% Success Rate</strong> – We have a proven track record of recovering funds</li>
                <li><strong>Professional Team</strong> – Our experts specialize in financial fraud recovery</li>
                <li><strong>24/7 Support</strong> – We're here for you every step of the way</li>
                <li><strong>Money-Back Guarantee</strong> – If we don't recover your funds, you don't pay</li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[hsl(220,70%,15%)] mb-2 sm:mb-3">Our Values</h2>
              <p className="text-sm sm:text-base">
                We believe in transparency, integrity, and dedication. Every case matters to us, and we treat your situation with the urgency and care it deserves.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}