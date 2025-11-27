import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

interface FAQProps {
  onGetStarted?: () => void;
}

export default function FAQ({ onGetStarted }: FAQProps) {
  const faqs = [
    {
      question: "How does the National Recovery Advocates service work?",
      answer: "Our service follows a simple 4-step process: (1) Submit your case through our secure online form with details about the scam, including your Telegram username, (2) Our expert team reviews your case within 24 hours and develops a recovery strategy, (3) We work with financial institutions and law enforcement to track and recover your funds, (4) Once recovered, your funds are returned to you. We keep you updated throughout the entire process via email and Telegram."
    },
    {
      question: "How will I receive updates about my case?",
      answer: "After submitting your case, our admin team will contact you directly through email and Telegram to provide all updates and details about your case progress. You'll receive regular updates throughout the recovery process, and you can always reach out to us via Telegram for any questions or concerns."
    },
    {
      question: "What is your success rate?",
      answer: "We maintain an 85% success rate across all cases. Our experienced team has recovered over $2.5 million for more than 500 clients. While we cannot guarantee success in every case, we thoroughly evaluate each situation before accepting it and only take on cases where we believe recovery is possible."
    },
    {
      question: "When do I need to pay the $950 fee?",
      answer: "Payment is not required upfront. First, our admin team reviews your case to confirm whether it can proceed. If your case is approved, our admin and recovery team will contact you via email and Telegram to discuss the next steps, including payment details. This fee covers lawyer fees, investigation costs, and all recovery operations necessary for your case."
    },
    {
      question: "What information do I need to provide?",
      answer: "You'll need to complete our 3-step submission form which includes: (1) Personal information (name, email, phone, and Telegram username), (2) Scam details (amount lost, scammer information, transaction details), and (3) Evidence upload (screenshots, transaction records, communication logs). You can upload multiple files including images and documents. The more information you provide, the better we can assist you."
    },
    {
      question: "Why do I need to provide my Telegram username?",
      answer: "We require your Telegram username so our admin team can contact you directly for updates, questions, and important information about your case. Telegram provides a secure and fast communication channel, ensuring you receive timely updates throughout the recovery process."
    },
    {
      question: "Is my information secure?",
      answer: "Absolutely. We use bank-level SSL encryption to protect all your data. Your information is stored securely in our encrypted database and never shared with third parties. All file uploads are stored in secure cloud storage with restricted access. We take your privacy and security very seriously - please read our Privacy Policy for full details."
    },
    {
      question: "How long does the recovery process take?",
      answer: "The recovery timeline varies depending on the complexity of your case. On average, most cases are resolved within 4-8 weeks. We provide regular updates throughout the process via email and Telegram. You'll be informed of any significant developments in your case immediately."
    },
    {
      question: "Can I submit multiple cases?",
      answer: "Yes, if you've been scammed multiple times, you can submit separate cases for each incident. Each case will have its own unique ID and will be reviewed individually by our team. We'll provide personalized recovery strategies for each case."
    },
    {
      question: "What if my case is rejected?",
      answer: "We carefully review each case before acceptance. If we determine that recovery is unlikely based on the information provided, we'll inform you immediately via email and Telegram. We'll also provide guidance on alternative steps you can take. We only accept cases where we believe we have a reasonable chance of helping you recover your funds."
    }
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-white">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[hsl(220,70%,15%)] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            Everything you need to know about our recovery service
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border-2 rounded-lg px-4 md:px-6 hover:border-[hsl(45,100%,51%)] transition-colors duration-300"
            >
              <AccordionTrigger className="text-left font-semibold text-sm md:text-base text-[hsl(220,70%,15%)] hover:text-[hsl(45,100%,51%)] hover:no-underline py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 leading-relaxed text-sm md:text-base pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* CTA Section */}
        <div className="mt-8 md:mt-12 text-center bg-gradient-to-r from-[hsl(220,70%,15%)] to-[hsl(220,60%,20%)] rounded-lg p-6 md:p-8">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">
            Still Have Questions?
          </h3>
          <p className="text-gray-300 mb-4 md:mb-6 text-sm md:text-base">
            Our team is here to help. Start your case and we'll answer all your questions.
          </p>
          <Button 
            type="button"
            size="lg"
            onClick={(e) => {
              e.preventDefault();
              onGetStarted?.();
            }}
            className="bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)] font-bold w-full sm:w-auto"
          >
            Get Started Now
          </Button>
        </div>
      </div>
    </section>
  );
}