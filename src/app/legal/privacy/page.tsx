'use client';

/**
 * Privacy Policy Page
 */

import { Navbar, Footer } from '@/components/layout';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-card rounded-2xl shadow-lg border border-border p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-2xl">privacy_tip</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Privacy Policy</h1>
              <p className="text-sm text-muted">Last updated: January 2025</p>
            </div>
          </div>

          <div className="space-y-8 text-foreground">
            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Introduction</h2>
              <p className="text-muted">
                MyKoCo ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Information We Collect</h2>
              <h3 className="font-medium mb-2">Personal Information</h3>
              <p className="text-muted mb-4">
                We may collect personal information that you voluntarily provide to us when you:
              </p>
              <ul className="list-disc list-inside text-muted space-y-2 ml-4">
                <li>Create an account or profile</li>
                <li>Make a purchase</li>
                <li>Subscribe to our newsletter</li>
                <li>Contact customer support</li>
                <li>Use our AI skincare consultant</li>
              </ul>

              <h3 className="font-medium mb-2 mt-6">Information Collected Automatically</h3>
              <p className="text-muted">
                When you visit our website, we may automatically collect certain information including your IP address, browser type, device information, pages visited, and time spent on our site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">How We Use Your Information</h2>
              <p className="text-muted mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-muted space-y-2 ml-4">
                <li>Process and fulfill your orders</li>
                <li>Provide personalized product recommendations</li>
                <li>Improve our AI skincare consultant</li>
                <li>Send order confirmations and updates</li>
                <li>Respond to your inquiries and support requests</li>
                <li>Send marketing communications (with your consent)</li>
                <li>Analyze website usage and improve our services</li>
                <li>Prevent fraud and ensure security</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Sharing Your Information</h2>
              <p className="text-muted mb-4">
                We may share your information with:
              </p>
              <ul className="list-disc list-inside text-muted space-y-2 ml-4">
                <li><strong>Service Providers:</strong> Third parties that help us operate our business (payment processors, shipping carriers, etc.)</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              </ul>
              <p className="text-muted mt-4">
                We do not sell your personal information to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Cookies and Tracking</h2>
              <p className="text-muted">
                We use cookies and similar tracking technologies to enhance your experience on our website. You can control cookie preferences through your browser settings. Essential cookies are required for the website to function properly.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Data Security</h2>
              <p className="text-muted">
                We implement appropriate technical and organizational measures to protect your personal information. However, no method of transmission over the Internet is 100% secure. We encourage you to use strong passwords and protect your account credentials.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Your Rights</h2>
              <p className="text-muted mb-4">
                Depending on your location, you may have the following rights:
              </p>
              <ul className="list-disc list-inside text-muted space-y-2 ml-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Delete your personal information</li>
                <li>Object to processing of your information</li>
                <li>Data portability</li>
                <li>Withdraw consent</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Children's Privacy</h2>
              <p className="text-muted">
                Our services are not intended for individuals under the age of 16. We do not knowingly collect personal information from children.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Changes to This Policy</h2>
              <p className="text-muted">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Contact Us</h2>
              <p className="text-muted">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-surface rounded-xl">
                <p className="text-foreground">Email: privacy@mykoco.com</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
