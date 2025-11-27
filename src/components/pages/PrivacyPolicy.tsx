import { Shield, ArrowLeft, AlertTriangle, Lock, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

export default function PrivacyPolicy() {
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
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[hsl(220,70%,15%)]">Privacy Policy</h1>
          </div>

          <p className="text-xs md:text-sm text-gray-500 mb-6 md:mb-8">Last Updated: January 2024</p>

          <div className="space-y-6 md:space-y-8">
            <section>
              <div className="flex items-center gap-2 mb-3">
                <Lock className="w-5 h-5 md:w-6 md:h-6 text-[hsl(45,100%,51%)]" />
                <h2 className="text-xl md:text-2xl font-bold text-[hsl(220,70%,15%)]">Your Data Protection</h2>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                At National Recovery Advocates (NRA), we take your privacy seriously. We are committed to protecting your personal information and using it only for the purpose of recovering your funds from scams.
              </p>
              <ul className="mt-4 space-y-2 text-sm md:text-base text-gray-700">
                <li>✓ We <strong>DO NOT</strong> sell, share, or misuse your personal data</li>
                <li>✓ Your information is encrypted and stored securely</li>
                <li>✓ We only use your data to process your case and communicate with you</li>
                <li>✓ Your financial information is handled with bank-level security</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <UserCheck className="w-5 h-5 md:w-6 md:h-6 text-[hsl(45,100%,51%)]" />
                <h2 className="text-xl md:text-2xl font-bold text-[hsl(220,70%,15%)]">Information We Collect</h2>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                To help recover your funds, we collect:
              </p>
              <ul className="mt-4 space-y-2 text-sm md:text-base text-gray-700">
                <li>• Personal identification information (name, email, phone, Telegram username)</li>
                <li>• Details about the scam incident</li>
                <li>• Transaction records and evidence</li>
                <li>• Communication records for case management</li>
              </ul>
              <p className="mt-4 text-sm md:text-base text-gray-700">
                All information is used <strong>exclusively</strong> for your case recovery and is never shared with third parties without your explicit consent.
              </p>
            </section>

            <Card className="border-2 border-red-500 bg-red-50">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 md:w-8 md:h-8 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-red-900 mb-2 md:mb-3">
                      ⚠️ IMPORTANT SECURITY WARNING
                    </h3>
                    <div className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-800">
                      <p className="font-semibold">
                        Beware of Fake Support Accounts and Impersonators
                      </p>
                      <p>
                        We have been made aware of fraudulent individuals and fake accounts impersonating NRA (National Recovery Advocates) staff. These scammers may contact you claiming to be our support team or admins.
                      </p>
                      <div className="bg-white p-3 md:p-4 rounded border-2 border-red-300 mt-3">
                        <p className="font-bold text-red-900 mb-2">If you are contacted by someone claiming to be from NRA (National Recovery Advocates):</p>
                        <ul className="space-y-1 text-xs md:text-sm">
                          <li>✗ Do NOT share your personal information</li>
                          <li>✗ Do NOT send money or make payments outside our official platform</li>
                          <li>✗ Do NOT click on suspicious links</li>
                          <li>✓ ALWAYS verify through our official website or support channels</li>
                        </ul>
                      </div>
                      <p className="font-semibold mt-4">
                        If you accidentally get scammed by someone impersonating us:
                      </p>
                      <p>
                        <strong>REPORT IT IMMEDIATELY</strong> to our official support team. We are actively fighting against these fraudulent activities and will take action. Remember: <strong>WE ARE NOT THE SCAMMERS</strong> – we are here to help you fight against scams.
                      </p>
                      <div className="mt-4 p-3 bg-amber-100 rounded border border-amber-400">
                        <p className="font-semibold text-amber-900">Official Contact Methods:</p>
                        <ul className="text-xs md:text-sm mt-2 space-y-1">
                          <li>📧 Email: recoveryagencyhelp@gmail.com</li>
                          <li>💬 Live Chat: 24/7 Active Support via the yellow chat button</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <section>
              <h2 className="text-xl md:text-2xl font-bold text-[hsl(220,70%,15%)] mb-3">Data Retention</h2>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                We retain your case information for as long as necessary to complete your recovery and for legal compliance purposes. You may request deletion of your data at any time after your case is closed.
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold text-[hsl(220,70%,15%)] mb-3">Your Rights</h2>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                You have the right to:
              </p>
              <ul className="mt-4 space-y-2 text-sm md:text-base text-gray-700">
                <li>• Access your personal data</li>
                <li>• Request corrections to your information</li>
                <li>• Request deletion of your data</li>
                <li>• Opt-out of marketing communications</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold text-[hsl(220,70%,15%)] mb-3">Contact Us</h2>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                If you have any questions about our privacy policy or how we handle your data, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-slate-100 rounded-lg">
                <p className="font-semibold text-sm md:text-base">Email: recoveryagencyhelp@gmail.com</p>
                <p className="font-semibold text-sm md:text-base">24/7 Active Support via the yellow chat button</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}