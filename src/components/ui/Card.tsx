import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  padding = 'md',
}) => {
  const paddingSizes = {
    none: '',
    sm: 'p-4',
    md: 'p-6 md:p-8',
    lg: 'p-8 md:p-10',
  };
  
  const hoverStyles = hover 
    ? 'hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer' 
    : '';
  
  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm ${paddingSizes[padding]} ${hoverStyles} ${className}`}>
      {children}
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  className = '',
}) => {
  return (
    <Card hover className={`text-center ${className}`}>
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-100 text-cyan-600 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </Card>
  );
};

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  organization?: string;
  image: string;
  className?: string;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  name,
  role,
  organization,
  image,
  className = '',
}) => {
  return (
    <Card className={`flex flex-col h-full ${className}`}>
      <div className="flex-1">
        <svg className="w-8 h-8 text-cyan-500 mb-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <p className="text-slate-700 text-lg leading-relaxed mb-6 italic">"{quote}"</p>
      </div>
      <div className="flex items-center gap-4">
        <img 
          src={image} 
          alt={`Portrait of ${name}`}
          className="w-14 h-14 rounded-full object-cover border-2 border-cyan-100"
          loading="lazy"
        />
        <div>
          <p className="font-semibold text-slate-900">{name}</p>
          <p className="text-sm text-slate-600">{role}</p>
          {organization && <p className="text-sm text-cyan-600">{organization}</p>}
        </div>
      </div>
    </Card>
  );
};

interface PricingCardProps {
  title: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  ctaHref?: string;
  highlighted?: boolean;
  badge?: string;
  className?: string;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  period,
  features,
  cta,
  ctaHref = '#contact',
  highlighted = false,
  badge,
  className = '',
}) => {
  return (
    <div className={`relative rounded-xl border-2 p-6 md:p-8 ${highlighted ? 'border-cyan-500 bg-cyan-50/50 shadow-lg' : 'border-slate-200 bg-white'} ${className}`}>
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
          {badge}
        </div>
      )}
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-4xl font-bold text-slate-900">{price}</span>
          {period !== 'Custom' && <span className="text-slate-600">/{period}</span>}
        </div>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <svg className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-700">{feature}</span>
          </li>
        ))}
      </ul>
      <a
        href={ctaHref}
        className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-colors min-h-[48px] flex items-center justify-center ${
          highlighted 
            ? 'bg-cyan-600 text-white hover:bg-cyan-700' 
            : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
        }`}
      >
        {cta}
      </a>
    </div>
  );
};

export default Card;
