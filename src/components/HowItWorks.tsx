import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Detect',
      description: 'Our sensor continuously monitors your water source for harmful contaminants and quality changes.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      color: 'cyan',
    },
    {
      number: '02',
      title: 'Alert',
      description: 'When a problem is detected, you receive an instant SMS or app notification—no smartphone required.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      color: 'orange',
    },
    {
      number: '03',
      title: 'Act',
      description: 'Follow simple guidance to protect your family. Our local partners are ready to help if needed.',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'green',
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'cyan':
        return {
          bg: 'bg-cyan-100',
          text: 'text-cyan-600',
          border: 'border-cyan-500',
          number: 'text-cyan-500',
        };
      case 'orange':
        return {
          bg: 'bg-orange-100',
          text: 'text-orange-600',
          border: 'border-orange-500',
          number: 'text-orange-500',
        };
      case 'green':
        return {
          bg: 'bg-green-100',
          text: 'text-green-600',
          border: 'border-green-500',
          number: 'text-green-500',
        };
      default:
        return {
          bg: 'bg-slate-100',
          text: 'text-slate-600',
          border: 'border-slate-500',
          number: 'text-slate-500',
        };
    }
  };

  return (
    <section 
      id="how-it-works" 
      className="py-16 md:py-24 bg-white"
      aria-labelledby="how-it-works-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-cyan-600 font-semibold text-sm uppercase tracking-wider mb-4">
            How It Works
          </span>
          <h2 
            id="how-it-works-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6"
          >
            Simple Protection in Three Steps
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            No technical knowledge required. Install once, stay protected always.
          </p>
        </div>

        {/* Steps - Mobile (Vertical) */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, index) => {
            const colors = getColorClasses(step.color);
            return (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-full ${colors.bg} ${colors.text} flex items-center justify-center flex-shrink-0`}>
                    {step.icon}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-full bg-slate-200 my-2" aria-hidden="true" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <span className={`text-sm font-bold ${colors.number}`}>Step {step.number}</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Steps - Desktop (Horizontal) */}
        <div className="hidden lg:block">
          <div className="grid lg:grid-cols-3 gap-8 relative">
            {/* Connection line */}
            <div className="absolute top-16 left-1/6 right-1/6 h-0.5 bg-slate-200 hidden lg:block" aria-hidden="true">
              <div className="absolute left-1/4 -top-1.5 w-4 h-4 border-t-2 border-r-2 border-slate-300 transform rotate-45" />
              <div className="absolute right-1/4 -top-1.5 w-4 h-4 border-t-2 border-r-2 border-slate-300 transform rotate-45" />
            </div>

            {steps.map((step, index) => {
              const colors = getColorClasses(step.color);
              return (
                <div key={index} className="relative text-center">
                  <div className={`w-32 h-32 rounded-full ${colors.bg} ${colors.text} flex items-center justify-center mx-auto mb-6 relative z-10`}>
                    {step.icon}
                    <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white border-2 ${colors.border} flex items-center justify-center text-sm font-bold ${colors.number}`}>
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed max-w-xs mx-auto">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Visual Flow Diagram */}
        <div className="mt-16 p-8 bg-slate-50 rounded-2xl">
          <div className="flex flex-wrap justify-center items-center gap-4 text-center">
            <div className="flex items-center gap-2 bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full font-medium">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              <span>Water Tested</span>
            </div>
            <svg className="w-6 h-6 text-slate-400 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <div className="flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-medium">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
              </svg>
              <span>Alert Sent</span>
            </div>
            <svg className="w-6 h-6 text-slate-400 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm4.59-12.42L10 14.17l-2.59-2.58L6 13l4 4 8-8z"/>
              </svg>
              <span>Family Protected</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
