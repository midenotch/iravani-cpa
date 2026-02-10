
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        
        {/* Trust Logos / Bar */}
        <section className="py-12 bg-white border-y border-slate-50">
          <div className="container mx-auto px-6">
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
              <span className="text-xl md:text-2xl font-serif font-bold italic text-slate-700">CPA Professional Corp</span>
              <span className="text-xl md:text-2xl font-sans font-extrabold tracking-tighter text-slate-800">CGA CANADA</span>
              <span className="text-xl md:text-2xl font-sans font-black text-slate-900">IRS ENROLLED</span>
              <span className="text-xl md:text-2xl font-serif font-semibold text-slate-600 underline decoration-blue-500">Wealth Advisory</span>
            </div>
          </div>
        </section>

        <Services />
        
        {/* Why Choose Us Minimal Section */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
            <div className="bg-white p-10 rounded-3xl shadow-sm">
              <div className="text-4xl mb-4">💎</div>
              <h4 className="text-xl font-bold mb-3">Unwavering Integrity</h4>
              <p className="text-slate-500">We prioritize honest, transparent advice above all else, ensuring your financial health is always protected.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm">
              <div className="text-4xl mb-4">🎯</div>
              <h4 className="text-xl font-bold mb-3">Precision Focused</h4>
              <p className="text-slate-500">Our meticulous approach to accounting means no detail is overlooked, minimizing audit risks significantly.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm">
              <div className="text-4xl mb-4">🤝</div>
              <h4 className="text-xl font-bold mb-3">Client Centric</h4>
              <p className="text-slate-500">You are not just a file to us. We offer personalized attention and rapid response times for every client.</p>
            </div>
          </div>
        </section>

        <About />
        
        {/* FAQ/CTA teaser */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 text-center max-w-4xl">
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Ready to streamline your finances?</h3>
            <p className="text-xl text-slate-600 mb-10">
              Join hundreds of satisfied business owners and individuals who trust Iravani CPA for their financial peace of mind.
            </p>
            <a 
              href="#contact" 
              className="inline-block bg-blue-600 text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all hover:-translate-y-1"
            >
              Start Free Consultation
            </a>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
