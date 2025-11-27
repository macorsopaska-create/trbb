import { Card, CardContent } from "@/components/ui/card";
import { FileText, Search, DollarSign, CheckCircle } from "lucide-react";

export default function ProcessTimeline() {
  const steps = [
    {
      number: "01",
      icon: FileText,
      title: "Submit Your Case",
      description: "Fill out our secure form with details about your scam, including your Telegram username. Upload evidence and documentation."
    },
    {
      number: "02",
      icon: Search,
      title: "Case Review",
      description: "Our expert team analyzes your case within 24 hours. We'll contact you via email and Telegram with our findings and recovery strategy."
    },
    {
      number: "03",
      icon: DollarSign,
      title: "Recovery Process",
      description: "We work with financial institutions and authorities to trace and recover your funds. Regular updates sent via email and Telegram."
    },
    {
      number: "04",
      icon: CheckCircle,
      title: "Payment & Closure",
      description: "If your case is approved, our admin and recovery team will contact you via email and Telegram to discuss the next steps, including payment details. In case the procedure cannot be completed within 30 days, your money will be 100% refunded."
    }
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[hsl(220,70%,15%)] mb-4">
            How It Works
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            Simple, transparent process from start to finish
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card 
                key={index} 
                className="relative border-2 hover:border-[hsl(45,100%,51%)] transition-all duration-300 hover:shadow-xl group"
              >
                {/* Step Number Badge */}
                <div className="absolute -top-3 -left-3 md:-top-4 md:-left-4 w-10 h-10 md:w-12 md:h-12 bg-[hsl(45,100%,51%)] rounded-full flex items-center justify-center font-bold text-[hsl(220,70%,15%)] text-base md:text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {step.number}
                </div>

                <CardContent className="p-4 md:p-6 pt-6 md:pt-8 space-y-3 md:space-y-4">
                  {/* Icon */}
                  <div className="flex justify-center">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-[hsl(220,70%,15%)] rounded-full flex items-center justify-center group-hover:bg-[hsl(45,100%,51%)] transition-colors duration-300">
                      <Icon className="w-6 h-6 md:w-8 md:h-8 text-white group-hover:text-[hsl(220,70%,15%)]" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-bold text-[hsl(220,70%,15%)] text-center">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm md:text-base text-gray-600 text-center leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>

                {/* Connector Arrow (hidden on mobile, shown on larger screens) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <div className="w-6 h-6 border-t-2 border-r-2 border-[hsl(45,100%,51%)] transform rotate-45"></div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}