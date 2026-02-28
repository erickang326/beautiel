'use client';

/**
 * Terms of Service Page
 */

import { Navbar, Footer } from '@/components/layout';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-card rounded-2xl shadow-lg border border-border p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-2xl">gavel</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Terms of Service</h1>
              <p className="text-sm text-muted">Last updated: January 2025</p>
            </div>
          </div>

          <div className="space-y-8 text-foreground">
            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted">
                By accessing and using MyKoCo ("the Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our Service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">2. Description of Service</h2>
              <p className="text-muted">
                MyKoCo is an e-commerce platform that sells authentic Korean beauty products. We also provide an AI-powered skincare consultant to help customers find products suited to their needs.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">3. User Accounts</h2>
              <p className="text-muted mb-4">
                To access certain features of our Service, you may need to create an account. You are responsible for:
              </p>
              <ul className="list-disc list-inside text-muted space-y-2 ml-4">
                <li>Maintaining the confidentiality of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Providing accurate and complete information</li>
                <li>Notifying us of any unauthorized use of your account</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">4. Products and Pricing</h2>
              <p className="text-muted mb-4">
                All products sold on MyKoCo are authentic Korean beauty products. We strive to display accurate product information and pricing, but errors may occur. We reserve the right to:
              </p>
              <ul className="list-disc list-inside text-muted space-y-2 ml-4">
                <li>Correct any errors in pricing or product descriptions</li>
                <li>Cancel orders if pricing errors are discovered</li>
                <li>Limit quantities available for purchase</li>
                <li>Modify or discontinue products without notice</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">5. Orders and Payment</h2>
              <p className="text-muted">
                All orders are subject to acceptance and availability. Payment must be received in full before orders are processed. We accept major credit cards and PayPal. All prices are in US Dollars (USD).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">6. Shipping and Delivery</h2>
              <p className="text-muted">
                We ship products from South Korea to various international destinations. Delivery times are estimates and may vary. We are not responsible for delays caused by customs, weather, or carrier issues. Please refer to our Shipping page for more details.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">7. Returns and Refunds</h2>
              <p className="text-muted">
                We offer a 30-day return policy for unopened products. Please refer to our Returns page for complete details on our return and refund procedures.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">8. AI Skincare Consultant</h2>
              <p className="text-muted">
                Our AI skincare consultant ("KOCO") provides product recommendations based on information you provide. These recommendations are for informational purposes only and should not be considered medical advice. Results may vary, and we do not guarantee specific outcomes from using recommended products.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">9. Intellectual Property</h2>
              <p className="text-muted">
                All content on our website, including text, graphics, logos, images, and software, is the property of MyKoCo or its content suppliers and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our written permission.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">10. Prohibited Activities</h2>
              <p className="text-muted mb-4">
                You agree not to:
              </p>
              <ul className="list-disc list-inside text-muted space-y-2 ml-4">
                <li>Use the Service for any illegal purpose</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with the proper functioning of the Service</li>
                <li>Collect user information without consent</li>
                <li>Use automated systems to access the Service</li>
                <li>Resell products purchased from us for commercial purposes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">11. Limitation of Liability</h2>
              <p className="text-muted">
                To the maximum extent permitted by law, MyKoCo shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">12. Indemnification</h2>
              <p className="text-muted">
                You agree to indemnify and hold harmless MyKoCo and its affiliates, officers, agents, and employees from any claim or demand arising from your use of the Service or violation of these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">13. Governing Law</h2>
              <p className="text-muted">
                These Terms shall be governed by and construed in accordance with the laws of the Republic of Korea, without regard to its conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">14. Changes to Terms</h2>
              <p className="text-muted">
                We reserve the right to modify these Terms at any time. We will notify users of significant changes by posting a notice on our website. Your continued use of the Service after changes constitutes acceptance of the new Terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">15. Contact Information</h2>
              <p className="text-muted">
                If you have any questions about these Terms, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-surface rounded-xl">
                <p className="text-foreground">Email: legal@mykoco.com</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
