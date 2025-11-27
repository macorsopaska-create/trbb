import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Story {
  name: string;
  recovered: string;
  testimonial: string;
  telegram: string;
}

const stories: Story[] = [
  {
    name: "Sarah Johnson",
    recovered: "$12,500",
    testimonial: "I was devastated after losing my savings to a refund scam. This team worked tirelessly and recovered almost all of my money. Professional, responsive, and truly caring.",
    telegram: "@sarajohnson99"
  },
  {
    name: "Michael Chen",
    recovered: "$8,300",
    testimonial: "After being scammed, I thought my money was gone forever. The recovery process was smooth and transparent. They kept me updated every step of the way. Highly recommend!",
    telegram: "@michaelchen01"
  },
  {
    name: "Emily Rodriguez",
    recovered: "$15,700",
    testimonial: "Outstanding service! They recovered my funds within 6 weeks. The team is knowledgeable, professional, and genuinely cares about helping victims. Worth every penny.",
    telegram: "@emilyyrodrz"
  },
  {
    name: "James Wilson",
    recovered: "$9,200",
    testimonial: "Exceptional team! They handled my case with utmost professionalism. The communication was clear and the results exceeded my expectations.",
    telegram: "@willsoonjames"
  },
  {
    name: "Lisa Anderson",
    recovered: "$11,400",
    testimonial: "I'm so grateful for their help. They recovered my money and gave me peace of mind. The entire process was hassle-free and efficient.",
    telegram: "@andersonlizzz"
  },
  {
    name: "David Martinez",
    recovered: "$7,800",
    testimonial: "Professional, trustworthy, and results-driven. They delivered exactly what they promised. Highly satisfied with their service.",
    telegram: "@davidomm"
  }
];

export default function SuccessStoriesSection() {
  return (
    <section className="py-10 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[hsl(220,70%,15%)] mb-2 sm:mb-3">
            Success Stories
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600">
            Real clients, real recoveries, real results
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {stories.map((story, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5 md:p-6 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Name and Amount */}
              <div className="mb-3 sm:mb-4">
                <h3 className="text-base sm:text-lg font-bold text-[hsl(220,70%,15%)]">
                  {story.name}
                </h3>
                <p className="text-green-600 font-semibold text-xs sm:text-sm">
                  Recovered {story.recovered}
                </p>
              </div>

              {/* Testimonial */}
              <p className="text-gray-600 text-sm mb-6 line-clamp-4">
                "{story.testimonial}"
              </p>

              {/* Telegram Button */}
              <a
                href={`https://t.me/${story.telegram.replace("@", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)] px-4 py-2 rounded-lg font-semibold transition-colors duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                Telegram
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
