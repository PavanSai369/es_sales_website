import React from 'react';
import { PricingCard } from './ui/Card';

const Pricing: React.FC = () => {
  const plans = [
    {
      title: "Home Sensor",
      price: "$29",
      period: "one-time",
      features: [
        "Single water source monitoring",
        "SMS alerts included",
        "2-year warranty",
        "Free installation guide",
      ],
      cta: "Buy Now",
      ctaHref: "#contact",
      highlighted: false,
    },
    {
      title: "Community Pack",
      price: "$199",
      period: "10 devices",
      features: [
        "10 home sensors included",
        "Bulk discount savings",
        "Priority support",
        "Training materials included",
        "3-year warranty",
      ],
      cta: "Buy Now",
      ctaHref: "#contact",
      highlighted: true,
      badge: "Best Value",
    },
    {
      title: "Partner Program",
      price: "Custom",
      period: "Custom",
      features: [
        "50+ device orders",
        "Dedicated account manager",
        "Custom training programs",
        "Data dashboard access",
        "Extended warranty options",
      ],
      cta: "Contact Sales",
      ctaHref: "#contact",
      highlighted: false,
    },
  ];

  return (
    <section 
      id="pricing" 
      className="py-16 md:py-24 bg-slate-50"
      aria-labelledby="pricing-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-cyan-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Pricing
          </span>
          <h2 
            id="pricing-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6"
          >
            Affordable Protection for Every Family
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Choose the plan that fits your needs. No hidden fees, no complicated contracts.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard
              key={index}
              title={plan.title}
              price={plan.price}
              period={plan.period}
              features={plan.features}
              cta={plan.cta}
              ctaHref={plan.ctaHref}
              highlighted={plan.highlighted}
              badge={plan.badge}
            />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">
            All prices in USD. Local currency options available.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
              </svg>
              <span>Free shipping to partner regions</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
              </svg>
              <span>30-day money-back guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
              </svg>
              <span>Lifetime SMS alerts included</span>
            </div>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-12 bg-white rounded-2xl p-6 md:p-8 border border-slate-200 max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Our Commitment to You</h3>
              <p className="text-slate-600">
                Every Aquatech device is tested rigorously before shipping. If you're not satisfied, return it within 30 days for a full refund. We're here to help you protect your family.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
