import { useState } from "react";
import HeroSection from "./landing/HeroSection";
import ServicePackage from "./landing/ServicePackage";
import Testimonials from "./landing/Testimonials";
import ProcessTimeline from "./landing/ProcessTimeline";
import FAQ from "./landing/FAQ";
import CaseSubmissionForm from "./forms/CaseSubmissionForm";
import SupportChat from "./SupportChat";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import Logo from "./Logo";

type View = "landing" | "form";

function Home() {
  const [currentView, setCurrentView] = useState<View>("landing");
  const navigate = useNavigate();

  const handleGetStarted = () => {
    setCurrentView("form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToHome = () => {
    setCurrentView("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Render based on current view
  if (currentView === "form") {
    return (
      <CaseSubmissionForm 
        onSubmit={handleBackToHome}
        onCancel={handleBackToHome}
      />
    );
  }

  // Landing page view
  return (
    <div className="w-full min-h-screen bg-white">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Logo />
          </div>
          <div className="flex gap-2 sm:gap-4">
            <Button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                handleGetStarted();
              }}
              size="sm"
              className="bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)] text-xs sm:text-sm px-3 sm:px-4"
            >
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Landing Page Sections */}
      <HeroSection onGetStarted={handleGetStarted} />
      <ServicePackage onGetStarted={handleGetStarted} />
      <Testimonials />
      <ProcessTimeline />
      <FAQ onGetStarted={handleGetStarted} />

      {/* Footer */}
      <footer className="bg-[hsl(220,70%,15%)] text-white py-8 sm:py-12 px-3 sm:px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center sm:text-left">
              <div className="flex items-center gap-2 mb-4 justify-center sm:justify-start">
                <Logo />
              </div>
              <p className="text-gray-300 text-sm sm:text-base">
                Professional refund recovery service with proven results.
              </p>
            </div>
            <div className="text-center sm:text-left">
              <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Quick Links</h3>
              <ul className="space-y-2 text-gray-300 text-sm sm:text-base">
                <li>
                  <button 
                    onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); navigate("/about"); }} 
                    className="hover:text-[hsl(45,100%,51%)] transition-colors"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); navigate("/how-it-works"); }} 
                    className="hover:text-[hsl(45,100%,51%)] transition-colors"
                  >
                    How It Works
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); navigate("/success-stories"); }} 
                    className="hover:text-[hsl(45,100%,51%)] transition-colors"
                  >
                    Success Stories
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); navigate("/faq"); }} 
                    className="hover:text-[hsl(45,100%,51%)] transition-colors"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); navigate("/privacy"); }} 
                    className="hover:text-[hsl(45,100%,51%)] transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
            <div className="text-center sm:text-left">
              <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Contact</h3>
              <ul className="space-y-2 text-gray-300 text-sm sm:text-base">
                <li className="break-words">Email: recoveryagencyhelp@gmail.com</li>
                <li>24/7 Active Support via the yellow chat button</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
            <p className="text-gray-400 text-xs sm:text-sm">&copy; 2024 National Recovery Advocates. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Live Support Chat Widget */}
      <SupportChat />
    </div>
  );
}

export default Home;