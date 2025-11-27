import { Shield, ArrowLeft, Star, MessageCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";

export default function SuccessStories() {
  const navigate = useNavigate();

  const stories = [
    {
      name: "Sarah Johnson",
      avatar: "https://i.imgur.com/mFgNGlY.jpeg",
      initials: "SJ",
      recovered: "$12,500",
      telegram: "sarajohnson99",
      text: "I was devastated after losing my savings to a refund scam. This team worked tirelessly and recovered almost all of my money. Professional, responsive, and truly caring.",
      rating: 5,
      verified: true
    },
    {
      name: "Michael Chen",
      avatar: "https://i.imgur.com/FyqnrtE.jpeg",
      initials: "MC",
      recovered: "$8,300",
      telegram: "michaelchen01",
      text: "After being scammed, I thought my money was gone forever. The recovery process was smooth and transparent. They kept me updated every step of the way. Highly recommend!",
      rating: 5,
      verified: true
    },
    {
      name: "Emily Rodriguez",
      avatar: "https://i.imgur.com/6ZOKvFP.jpeg",
      initials: "ER",
      recovered: "$15,700",
      telegram: "emilyyrodrz",
      text: "Outstanding service! They recovered my funds within 6 weeks. The team is knowledgeable, professional, and genuinely cares about helping victims. Worth every penny.",
      rating: 5,
      verified: true
    },
    {
      name: "James Wilson",
      avatar: "https://i.imgur.com/Xbi1Lqx.jpeg",
      initials: "JW",
      recovered: "$9,200",
      telegram: "willsoonjames",
      text: "Exceptional team! They handled my case with utmost professionalism. The communication was clear and the results exceeded my expectations.",
      rating: 5,
      verified: true
    },
    {
      name: "Lisa Anderson",
      avatar: "https://i.imgur.com/roeCRhY.jpeg",
      initials: "LA",
      recovered: "$11,400",
      telegram: "andersonlizzz",
      text: "I'm so grateful for their help. They recovered my money and gave me peace of mind. The entire process was hassle-free and efficient.",
      rating: 5,
      verified: true
    },
    {
      name: "David Martinez",
      avatar: "https://i.imgur.com/b0Brfkm.jpeg",
      initials: "DM",
      recovered: "$7,800",
      telegram: "davidomm",
      text: "Professional, trustworthy, and results-driven. They delivered exactly what they promised. Highly satisfied with their service.",
      rating: 5,
      verified: true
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
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[hsl(220,70%,15%)]">Success Stories</h1>
          </div>

          <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 sm:mb-8">
            Real stories from real clients who recovered their funds with our help. Join over 500+ satisfied clients who got their money back.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {stories.map((story, index) => (
              <Card key={index} className="border-2 hover:border-[hsl(45,100%,51%)] transition-all duration-300 hover:shadow-xl">
                <CardContent className="p-4 sm:p-5 md:p-6 space-y-3 md:space-y-4">
                  <div className="flex items-center gap-3 md:gap-4">
                    <Avatar className="w-12 h-12 md:w-14 md:h-14 border-2 border-[hsl(45,100%,51%)]">
                      <AvatarImage src={story.avatar} alt={story.name} />
                      <AvatarFallback className="bg-[hsl(220,70%,15%)] text-white">
                        {story.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-[hsl(220,70%,15%)] text-sm md:text-base">{story.name}</h3>
                        {story.verified && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(story.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 md:w-4 md:h-4 fill-[hsl(45,100%,51%)] text-[hsl(45,100%,51%)]" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-start">
                    <Badge className="bg-green-500 hover:bg-green-600 text-white text-xs md:text-sm">
                      Recovered {story.recovered}
                    </Badge>
                  </div>

                  <p className="text-gray-600 italic text-sm md:text-base leading-relaxed">
                    "{story.text}"
                  </p>

                  <a
                    href={`https://t.me/${story.telegram}`}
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

          <div className="mt-8 text-center p-6 bg-gradient-to-r from-[hsl(220,70%,15%)] to-[hsl(220,70%,25%)] rounded-lg text-white">
            <h3 className="text-2xl font-bold mb-2">Your Success Story Could Be Next</h3>
            <p className="mb-4">Join hundreds of satisfied clients who recovered their funds</p>
            <Button
              size="lg"
              className="bg-[hsl(45,100%,51%)] text-[hsl(220,70%,15%)] hover:bg-[hsl(45,100%,45%)]"
              onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); navigate("/"); }}
            >
              Start Your Recovery
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}