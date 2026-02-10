
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-white">
          <path d="M44.7,-76.4C58.1,-69.2,69.2,-58.1,76.4,-44.7C83.7,-31.3,87.1,-15.7,85.2,-0.9C83.3,13.8,76.1,27.7,68.8,41.1C61.5,54.5,54.1,67.4,42.7,74.7C31.3,82,15.7,83.7,0.7,82.4C-14.3,81.1,-28.5,76.9,-41.8,69.5C-55.1,62.2,-67.4,51.8,-75.4,38.8C-83.3,25.8,-86.8,10.2,-85.4,-4.8C-84,-19.9,-77.7,-34.4,-68.8,-46.8C-59.9,-59.2,-48.4,-69.5,-35.3,-76.9C-22.1,-84.3,-11.1,-88.8,2.1,-92.4C15.2,-96,31.3,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">About the Firm</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8">Decades of Trusted Financial Partnership</h3>
            
            <p className="text-slate-300 text-lg mb-6 leading-relaxed">
              Iravani CPA Professional Corporation is built on a foundation of integrity, professionalism, and commitment to client success. We believe that accounting is more than just numbers; it's about building lasting relationships and providing the strategic insight needed to thrive in today's economy.
            </p>
            
            <p className="text-slate-300 text-lg mb-10 leading-relaxed">
              Founded by Sholeh Iravani, CPA, CGA, our firm brings over 15 years of deep expertise in Canadian and U.S. tax law. We pride ourselves on offering the sophisticated capabilities of a large firm with the personalized touch and accessibility of a boutique practice.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                'Certified Professional Accountants',
                'U.S. & Canada Tax Specialist',
                'Fixed-Price Engagements Available',
                'Free Initial Consultation',
                'Advanced Security Protocols',
                'Digital-First Workflow'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 text-slate-200">
                  <CheckCircle2 className="text-blue-500 w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Executive Office" 
                className="rounded-2xl w-full h-64 object-cover shadow-2xl"
              />
              <div className="bg-blue-600 p-8 rounded-2xl">
                <p className="text-4xl font-bold mb-1">100%</p>
                <p className="text-sm uppercase tracking-wider font-bold opacity-80">Compliance Record</p>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
                <p className="text-4xl font-bold mb-1">15+</p>
                <p className="text-sm uppercase tracking-wider font-bold opacity-80">Years Experience</p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800" 
                alt="Professional Consultation Meeting" 
                className="rounded-2xl w-full h-64 object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
