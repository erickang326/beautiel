'use client';

/**
 * Shipping Information Page
 */

import { Navbar, Footer } from '@/components/layout';

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-card rounded-2xl shadow-lg border border-border p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-2xl">local_shipping</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground">Shipping Information</h1>
          </div>

          <div className="space-y-8 text-foreground">
            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">International Shipping</h2>
              <p className="text-muted mb-4">
                We ship authentic Korean beauty products directly from South Korea to customers worldwide. All products are carefully packaged to ensure they arrive in perfect condition.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Shipping Destinations</h2>
              <p className="text-muted mb-4">
                We currently ship to the following regions:
              </p>
              <ul className="list-disc list-inside text-muted space-y-2 ml-4">
                <li>United States & Canada</li>
                <li>European Union countries</li>
                <li>United Kingdom</li>
                <li>Japan</li>
                <li>Southeast Asia</li>
                <li>Australia & New Zealand</li>
                <li>Middle East</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Delivery Times</h2>
              <div className="bg-surface rounded-xl p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-medium mb-2">Standard Shipping</h3>
                    <p className="text-sm text-muted">7-14 business days</p>
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">Express Shipping</h3>
                    <p className="text-sm text-muted">3-5 business days</p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted mt-4">
                * Delivery times may vary depending on customs processing in your country.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Shipping Costs</h2>
              <p className="text-muted mb-4">
                Shipping costs are calculated at checkout based on your location and the weight of your order. Free shipping is available for orders over $100 USD.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Order Tracking</h2>
              <p className="text-muted">
                Once your order ships, you will receive an email with tracking information. You can track your package through our website or directly through the carrier's website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Customs & Duties</h2>
              <p className="text-muted">
                International orders may be subject to customs duties and taxes. These charges are the responsibility of the recipient and vary by country. Please check with your local customs office for more information.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
