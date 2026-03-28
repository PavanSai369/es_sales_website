import React from 'react';
import { TestimonialCard } from './ui/Card';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "Before Aquatech, we never knew if our water was safe. Now we have peace of mind. When the alert came last monsoon, we knew to boil our water immediately.",
      name: "Priya Sharma",
      role: "Mother of three",
      organization: "Rajpur Village, India",
      image: "/images/testimonial-1.jpg",
    },
    {
      quote: "Installing Aquatech devices in our partner villages was simple. The training took just one day, and families understood how to use it right away.",
      name: "Joseph Mwangi",
      role: "Program Director",
      organization: "CleanWater Initiative Kenya",
      image: "/images/testimonial-2.jpg",
    },
    {
      quote: "We've reduced waterborne illness reports by 60% in communities using Aquatech. The data helps us allocate resources where they're needed most.",
      name: "Dr. Maria Santos",
      role: "Public Health Officer",
      organization: "Rural Health Alliance",
      image: "/images/testimonial-3.jpg",
    },
  ];

  return (
    <section 
      id="testimonials" 
      className="py-16 md:py-24 bg-slate-50"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-cyan-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Testimonials
          </span>
          <h2 
            id="testimonials-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6"
          >
            Trusted by Communities Worldwide
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Hear from families and partners who've experienced the difference safe water makes.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              role={testimonial.role}
              organization={testimonial.organization}
              image={testimonial.image}
            />
          ))}
        </div>

        {/* Impact Stats */}
        <div className="mt-16 bg-gradient-to-r from-cyan-600 to-cyan-700 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-8">Our Impact in Numbers</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">60%</div>
              <div className="text-cyan-100">Reduction in waterborne illness</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">10K+</div>
              <div className="text-cyan-100">Families protected</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">24/7</div>
              <div className="text-cyan-100">Continuous monitoring</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">98%</div>
              <div className="text-cyan-100">Customer satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
