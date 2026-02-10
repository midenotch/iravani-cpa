
import React from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-slate-50 rounded-[3rem] overflow-hidden shadow-sm border border-slate-100">
          <div className="grid lg:grid-cols-2">
            
            {/* Contact Info Sidebar */}
            <div className="bg-slate-900 text-white p-12 lg:p-16 flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-bold mb-6">Let's Discuss Your Financial Future</h3>
                <p className="text-slate-400 mb-12 text-lg">
                  Ready to take the next step? Fill out the form, or give us a call to schedule your consultation.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start space-x-5">
                    <div className="bg-slate-800 p-3 rounded-lg text-blue-400">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-1">Phone</p>
                      <p className="text-xl font-medium">{CONTACT_INFO.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-5">
                    <div className="bg-slate-800 p-3 rounded-lg text-blue-400">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-1">Email</p>
                      <p className="text-xl font-medium">{CONTACT_INFO.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-5">
                    <div className="bg-slate-800 p-3 rounded-lg text-blue-400">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-1">Office</p>
                      <p className="text-lg leading-relaxed">{CONTACT_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-5">
                    <div className="bg-slate-800 p-3 rounded-lg text-blue-400">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-1">Hours</p>
                      <p className="text-lg leading-relaxed">{CONTACT_INFO.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-8 border-t border-slate-800">
                <p className="text-sm text-slate-500 italic">
                  Iravani CPA Professional Corporation is a registered member of the Chartered Professional Accountants of Ontario.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-12 lg:p-16 bg-white">
              <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">First Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-0 rounded-xl px-5 py-4 transition-all"
                      placeholder="Jane"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-0 rounded-xl px-5 py-4 transition-all"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full bg-slate-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-0 rounded-xl px-5 py-4 transition-all"
                    placeholder="jane@company.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Service Interested In</label>
                  <select className="w-full bg-slate-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-0 rounded-xl px-5 py-4 transition-all">
                    <option>Corporate Tax</option>
                    <option>Personal Tax</option>
                    <option>Bookkeeping</option>
                    <option>Business Advisory</option>
                    <option>U.S. Tax Services</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-slate-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-0 rounded-xl px-5 py-4 transition-all"
                    placeholder="Tell us a bit about your situation..."
                  ></textarea>
                </div>

                <button className="w-full bg-blue-600 text-white font-bold py-5 rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center group">
                  Send Message
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
