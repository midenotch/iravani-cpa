
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">What We Offer</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Expert Financial Solutions for Every Need</h3>
          <p className="text-lg text-slate-600">
            We offer a wide range of professional accounting and tax services designed to give you peace of mind and financial clarity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="p-8 border border-slate-100 rounded-2xl bg-white hover:border-blue-100 hover:shadow-xl hover:shadow-slate-100 transition-all group flex flex-col"
            >
              <div className="w-16 h-16 bg-slate-50 text-slate-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 text-slate-900">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                {service.description}
              </p>
              <a 
                href="#contact" 
                className="text-sm font-bold text-blue-600 flex items-center group-hover:underline"
              >
                Learn More
                <svg className="w-4 h-4 ml-1 transform transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
