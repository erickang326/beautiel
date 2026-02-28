'use client';

/**
 * FAQ Page
 */

import { useState } from 'react';
import { Navbar, Footer } from '@/components/layout';

const faqs = [
  {
    category: 'Orders & Shipping',
    questions: [
      {
        q: 'How long does shipping take?',
        a: 'Standard shipping takes 7-14 business days, while express shipping takes 3-5 business days. Delivery times may vary depending on your location and customs processing.'
      },
      {
        q: 'Do you ship internationally?',
        a: 'Yes! We ship to most countries worldwide including the United States, Canada, European Union, United Kingdom, Japan, Southeast Asia, Australia, New Zealand, and the Middle East.'
      },
      {
        q: 'How can I track my order?',
        a: 'Once your order ships, you will receive an email with tracking information. You can also track your order by logging into your account on our website.'
      },
      {
        q: 'Is there free shipping?',
        a: 'Yes, we offer free standard shipping on orders over $100 USD.'
      }
    ]
  },
  {
    category: 'Products',
    questions: [
      {
        q: 'Are all products authentic?',
        a: 'Absolutely! We source all products directly from authorized Korean distributors and brands. Every product is 100% authentic and genuine.'
      },
      {
        q: 'How do I know which products are right for my skin?',
        a: 'We offer an AI-powered skin consultant called KOCO that can analyze your skin type and concerns to recommend the perfect products for you. Just click the "AI Consultant" button to get started!'
      },
      {
        q: 'Are the products suitable for sensitive skin?',
        a: 'Many Korean skincare products are formulated for sensitive skin. Our AI consultant can help you find products specifically designed for sensitive skin types.'
      },
      {
        q: 'What is the shelf life of the products?',
        a: 'Most skincare products have a shelf life of 2-3 years when unopened. Once opened, we recommend using products within 6-12 months for optimal results.'
      }
    ]
  },
  {
    category: 'Payments',
    questions: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and various local payment methods depending on your region.'
      },
      {
        q: 'Is my payment information secure?',
        a: 'Yes, we use industry-standard SSL encryption to protect your payment information. We never store your full credit card details on our servers.'
      },
      {
        q: 'What currency are prices displayed in?',
        a: 'All prices are displayed in US Dollars (USD) for consistency across all regions.'
      }
    ]
  },
  {
    category: 'Returns & Refunds',
    questions: [
      {
        q: 'What is your return policy?',
        a: 'We offer a 30-day return policy for unopened products in their original packaging. Please see our Returns page for full details.'
      },
      {
        q: 'How long does it take to receive a refund?',
        a: 'Once we receive and inspect your return, refunds are processed within 5-7 business days to your original payment method.'
      },
      {
        q: 'What if I receive a damaged product?',
        a: 'Please contact us within 48 hours of delivery with photos of the damage. We will arrange a replacement or full refund at no additional cost.'
      }
    ]
  }
];

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-card rounded-2xl shadow-lg border border-border p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-2xl">help</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground">Frequently Asked Questions</h1>
          </div>

          <div className="space-y-8">
            {faqs.map((section, sectionIdx) => (
              <div key={section.category}>
                <h2 className="text-xl font-semibold text-primary mb-4">{section.category}</h2>
                <div className="space-y-3">
                  {section.questions.map((item, idx) => {
                    const key = `${sectionIdx}-${idx}`;
                    const isOpen = openItems[key];
                    return (
                      <div
                        key={key}
                        className="bg-surface rounded-xl overflow-hidden"
                      >
                        <button
                          onClick={() => toggleItem(key)}
                          className="w-full px-6 py-4 flex items-center justify-between text-left"
                        >
                          <span className="font-medium text-foreground">{item.q}</span>
                          <span className={`material-symbols-outlined text-primary transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                            expand_more
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-4">
                            <p className="text-muted">{item.a}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-gradient-to-r from-[#f4258c]/10 to-surface rounded-xl">
            <h3 className="text-lg font-semibold text-foreground mb-2">Still have questions?</h3>
            <p className="text-muted mb-4">
              Can't find what you're looking for? Our customer support team is here to help!
            </p>
            <a
              href="/help/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-hover transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">mail</span>
              Contact Us
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
