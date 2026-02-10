
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-100 -skew-x-12 transform translate-x-1/4 z-0 hidden lg:block"></div>
      
      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            <span>Trusted Professional CPA Corporation</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-slate-900 mb-6">
            Expert Accounting for <span className="text-blue-600">Ambitious</span> Goals.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
            Providing comprehensive tax, accounting, and advisory services with a focus on integrity and personalized attention. We help you navigate financial complexity with ease.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a 
              href="#contact"
              className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-800 transition-all flex items-center justify-center group shadow-lg shadow-slate-200"
            >
              Book a Consultation
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#services"
              className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-all text-center"
            >
              Our Services
            </a>
          </div>

          <div className="mt-12 flex items-center space-x-8 opacity-70">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-slate-800">15+</span>
              <span className="text-xs uppercase tracking-widest font-semibold">Years Experience</span>
            </div>
            <div className="w-px h-10 bg-slate-300"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-slate-800">500+</span>
              <span className="text-xs uppercase tracking-widest font-semibold">Clients Served</span>
            </div>
            <div className="w-px h-10 bg-slate-300"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-slate-800">100%</span>
              <span className="text-xs uppercase tracking-widest font-semibold">Audit Ready</span>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
              alt="Modern Corporate Office" 
              className="w-full h-[500px] object-cover"
            />
          </div>
          {/* Decorative Card */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl z-20 max-w-xs animate-bounce-subtle">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <span className="font-bold text-slate-800">Tax Season Success</span>
            </div>
            <p className="text-sm text-slate-500">We managed 100% of filings ahead of schedule last quarter.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
