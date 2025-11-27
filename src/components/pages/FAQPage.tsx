import { Shield, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import FAQ from "@/components/landing/FAQ";

export default function FAQPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
        <Button
          variant="ghost"
          onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); navigate("/"); }}
          className="mb-6 md:mb-8 hover:bg-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <Shield className="w-8 h-8 md:w-10 md:h-10 text-[hsl(45,100%,51%)]" />
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[hsl(220,70%,15%)]">Frequently Asked Questions</h1>
          </div>

          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            Find answers to common questions about our TRB card scam recovery service.
          </p>

          <FAQ onGetStarted={() => { window.scrollTo({ top: 0, behavior: "smooth" }); navigate("/"); }} />
        </div>
      </div>
    </div>
  );
}