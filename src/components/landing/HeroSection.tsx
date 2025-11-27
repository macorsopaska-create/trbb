import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, DollarSign, TrendingUp } from "lucide-react";

interface HeroSectionProps {
  onGetStarted?: () => void;
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative bg-gradient-to-br from-[hsl(220,70%,15%)] via-[hsl(220,60%,20%)] to-[hsl(220,70%,15%)] text-white py-12 md:py-20 px-4 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center space-y-6 md:space-y-8">
          {/* Trust Badge */}
          <div className="flex justify-center">
            <Badge className="bg-[hsl(45,100%,51%)] text-[hsl(220,70%,15%)] hover:bg-[hsl(45,100%,51%)] px-3 md:px-4 py-2 text-xs md:text-sm font-semibold">
              <Shield className="w-3 h-3 md:w-4 md:h-4 mr-2" />
              Trusted Recovery Experts Since 2024
            </Badge>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight px-4">
            <span className="bg-gradient-to-r from-[hsl(45,100%,51%)] via-[hsl(45,100%,60%)] to-[hsl(45,100%,51%)] bg-clip-text text-transparent">
              Recover Your Money
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto px-4">
            Professional recovery service with proven results. We've helped hundreds of victims get their money back.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center pt-4">
            <Button 
              type="button"
              size="lg"
              onClick={(e) => {
                e.preventDefault();
                onGetStarted?.();
              }}
              className="bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)] font-bold text-base md:text-lg px-6 md:px-8 py-5 md:py-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
            >
              Start Your Recovery Now
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 pt-8 md:pt-12 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="flex items-center justify-center mb-2 md:mb-3">
                <Users className="w-6 h-6 md:w-8 md:h-8 text-[hsl(45,100%,51%)]" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-[hsl(45,100%,51%)]">500+</div>
              <div className="text-gray-300 mt-1 text-sm md:text-base">Clients Helped</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="flex items-center justify-center mb-2 md:mb-3">
                <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-[hsl(45,100%,51%)]" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-[hsl(45,100%,51%)]">85%</div>
              <div className="text-gray-300 mt-1 text-sm md:text-base">Success Rate</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="flex items-center justify-center mb-2 md:mb-3">
                <DollarSign className="w-6 h-6 md:w-8 md:h-8 text-[hsl(45,100%,51%)]" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-[hsl(45,100%,51%)]">$2.5M+</div>
              <div className="text-gray-300 mt-1 text-sm md:text-base">Recovered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}