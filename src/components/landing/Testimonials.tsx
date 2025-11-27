import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, CheckCircle, MessageCircle } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      avatar: "https://i.imgur.com/mFgNGlY.jpeg",
      initials: "SJ",
      rating: 5,
      recovered: "$12,500",
      text: "I was devastated after losing my savings to a refund scam. This team worked tirelessly and recovered almost all of my money. Professional, responsive, and truly caring.",
      verified: true,
      telegram: "sarajohnson99"
    },
    {
      name: "Michael Chen",
      avatar: "https://i.imgur.com/FyqnrtE.jpeg",
      initials: "MC",
      rating: 5,
      recovered: "$8,300",
      text: "After being scammed, I thought my money was gone forever. The recovery process was smooth and transparent. They kept me updated every step of the way. Highly recommend!",
      verified: true,
      telegram: "michaelchen01"
    },
    {
      name: "Emily Rodriguez",
      avatar: "https://i.imgur.com/6ZOKvFP.jpeg",
      initials: "ER",
      rating: 5,
      recovered: "$15,700",
      text: "Outstanding service! They recovered my funds within 6 weeks. The team is knowledgeable, professional, and genuinely cares about helping victims. Worth every penny.",
      verified: true,
      telegram: "emilyyrodrz"
    },
    {
      name: "James Wilson",
      avatar: "https://i.imgur.com/Xbi1Lqx.jpeg",
      initials: "JW",
      rating: 5,
      recovered: "$9,200",
      text: "Exceptional team! They handled my case with utmost professionalism. The communication was clear and the results exceeded my expectations.",
      verified: true,
      telegram: "willsoonjames"
    },
    {
      name: "Lisa Anderson",
      avatar: "https://i.imgur.com/roeCRhY.jpeg",
      initials: "LA",
      rating: 5,
      recovered: "$11,400",
      text: "I'm so grateful for their help. They recovered my money and gave me peace of mind. The entire process was hassle-free and efficient.",
      verified: true,
      telegram: "andersonlizzz"
    },
    {
      name: "David Martinez",
      avatar: "https://i.imgur.com/b0Brfkm.jpeg",
      initials: "DM",
      rating: 5,
      recovered: "$7,800",
      text: "Professional, trustworthy, and results-driven. They delivered exactly what they promised. Highly satisfied with their service.",
      verified: true,
      telegram: "davidomm"
    }
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[hsl(220,70%,15%)] mb-4">
            Success Stories
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            Real clients, real recoveries, real results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 hover:border-[hsl(45,100%,51%)] transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-4 md:p-6 space-y-3 md:space-y-4">
                {/* Avatar and Name */}
                <div className="flex items-center gap-3 md:gap-4">
                  <Avatar className="w-12 h-12 md:w-14 md:h-14 border-2 border-[hsl(45,100%,51%)]">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback className="bg-[hsl(220,70%,15%)] text-white">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-[hsl(220,70%,15%)] text-sm md:text-base">{testimonial.name}</h3>
                      {testimonial.verified && (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      )}
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 md:w-4 md:h-4 fill-[hsl(45,100%,51%)] text-[hsl(45,100%,51%)]" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recovery Badge */}
                <div className="flex justify-start">
                  <Badge className="bg-green-500 hover:bg-green-600 text-white text-xs md:text-sm">
                    Recovered {testimonial.recovered}
                  </Badge>
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-600 italic text-sm md:text-base leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Telegram Button */}
                <a
                  href={`https://t.me/${testimonial.telegram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg font-semibold transition-colors duration-200 text-xs md:text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Telegram
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}