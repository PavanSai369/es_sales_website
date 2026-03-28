import React from 'react';

const About: React.FC = () => {
  const stats = [
    { value: '10,000+', label: 'Families Protected' },
    { value: '50+', label: 'Community Partners' },
    { value: '15', label: 'Countries Served' },
  ];

  return (
    <section 
      id="about" 
      className="py-16 md:py-24 bg-white"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/images/about-community.jpg"
                alt="Community members gathering for water safety training with Aquatech staff"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-100 rounded-2xl -z-10" aria-hidden="true" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-orange-100 rounded-full -z-10" aria-hidden="true" />
          </div>

          {/* Content */}
          <div>
            <span className="inline-block text-cyan-600 font-semibold text-sm uppercase tracking-wider mb-4">
              About Us
            </span>
            <h2 
              id="about-heading"
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight"
            >
              Protecting Families,{' '}
              <span className="text-cyan-600">One Drop at a Time</span>
            </h2>
            
            <div className="space-y-4 text-slate-600 text-lg leading-relaxed mb-8">
              <p>
                Aquatech was founded with a simple mission: every family deserves access to safe drinking water, regardless of where they live.
              </p>
              <p>
                We understand that rural communities face unique challenges—limited infrastructure, unpredictable weather, and tight budgets. That's why we designed our water-monitoring devices to be affordable, durable, and easy to use.
              </p>
              <p>
                Our team works directly with local partners to ensure every device is installed correctly and every family knows how to respond to alerts. We're not just selling sensors; we're building lasting solutions.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-200">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-cyan-600 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
