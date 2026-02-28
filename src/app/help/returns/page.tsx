'use client';

/**
 * Returns & Refunds Page
 */

import { Navbar, Footer } from '@/components/layout';

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-card rounded-2xl shadow-lg border border-border p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-2xl">assignment_return</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground">Returns & Refunds</h1>
          </div>

          <div className="space-y-8 text-foreground">
            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Return Policy</h2>
              <p className="text-muted mb-4">
                We want you to be completely satisfied with your purchase. If you're not happy with your order, we offer a 30-day return policy for unopened products in their original packaging.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Eligibility for Returns</h2>
              <p className="text-muted mb-4">
                To be eligible for a return, your item must be:
              </p>
              <ul className="list-disc list-inside text-muted space-y-2 ml-4">
                <li>Unopened and in its original packaging</li>
                <li>Returned within 30 days of delivery</li>
                <li>Accompanied by the original receipt or proof of purchase</li>
                <li>Not a final sale or clearance item</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Non-Returnable Items</h2>
              <p className="text-muted mb-4">
                For hygiene and safety reasons, the following items cannot be returned:
              </p>
              <ul className="list-disc list-inside text-muted space-y-2 ml-4">
                <li>Opened or used products</li>
                <li>Products with broken seals</li>
                <li>Gift cards</li>
                <li>Items marked as final sale</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">How to Request a Return</h2>
              <div className="bg-surface rounded-xl p-6">
                <ol className="list-decimal list-inside text-muted space-y-3">
                  <li>Contact our customer service team at support@mykoco.com</li>
                  <li>Provide your order number and reason for return</li>
                  <li>Receive a Return Authorization (RA) number</li>
                  <li>Pack the item securely with all original packaging</li>
                  <li>Ship the item back using the provided return label</li>
                </ol>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Refund Process</h2>
              <p className="text-muted mb-4">
                Once we receive your returned item, we will inspect it and notify you of the approval or rejection of your refund. If approved, your refund will be processed within 5-7 business days to your original payment method.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Damaged or Defective Items</h2>
              <p className="text-muted">
                If you receive a damaged or defective item, please contact us within 48 hours of delivery with photos of the damage. We will arrange for a replacement or full refund at no additional cost to you.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Return Shipping</h2>
              <p className="text-muted">
                Return shipping costs are the responsibility of the customer unless the return is due to our error or a defective product. We recommend using a trackable shipping service for all returns.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
