import React from 'react';
import Button from './ui/Button';

const Partnerships: React.FC = () => {
  const partnerTypes = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      title: "International NGOs",
      description: "Partner with us to expand clean water access globally",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: "Government Agencies",
      description: "Support public health initiatives with reliable data",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Local Distributors",
      description: "Bring water safety solutions to your community",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: "Community Groups",
      description: "Empower your village with water monitoring",
    },
  ];

  // Placeholder partner logos
  const partners = [
    { name: "UNICEF", logo: "UNICEF" },
    { name: "World Health Org", logo: "WHO" },
    { name: "Water.org", logo: "Water.org" },
    { name: "Red Cross", logo: "Red Cross" },
    { name: "USAID", logo: "USAID" },
    { name: "Gates Foundation", logo: "Gates" },
  ];

  return (
    <section 
      id="partnerships" 
      className="py-16 md:py-24 bg-white"
      aria-labelledby="partnerships-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-cyan-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Partnerships
          </span>
          <h2 
            id="partnerships-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6"
          >
            Trusted by Leading Organizations
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            We partner with NGOs, government agencies, and local distributors to bring safe water monitoring to communities worldwide. Together, we're building a healthier future.
          </p>
        </div>

        {/* Partner Types Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {partnerTypes.map((type, index) => (
            <div 
              key={index} 
              className="text-center p-6 rounded-xl border border-slate-200 hover:border-cyan-300 hover:shadow-md transition-all duration-200"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cyan-100 text-cyan-600 mb-4">
                {type.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{type.title}</h3>
              <p className="text-slate-600 text-sm">{type.description}</p>
            </div>
          ))}
        </div>

        {/* Partner Logos */}
        <div className="bg-slate-50 rounded-2xl p-8 md:p-12">
          <p className="text-center text-sm text-slate-500 uppercase tracking-wider font-medium mb-8">
            Organizations we work with
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
            {partners.map((partner, index) => (
              <div 
                key={index} 
                className="w-full h-12 bg-slate-200 rounded-lg flex items-center justify-center text-slate-500 font-semibold text-sm"
                title={partner.name}
              >
                {partner.logo}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-lg text-slate-600 mb-6">
            Interested in bringing Aquatech to your community or organization?
          </p>
          <Button variant="primary" size="lg" href="#contact">
            Become a Partner
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Partnerships;
