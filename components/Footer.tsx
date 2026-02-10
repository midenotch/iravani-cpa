
import React from 'react';
import { NAV_LINKS, CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex flex-col mb-6">
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                IRAVANI <span className="font-light text-slate-500">CPA</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-slate-400">
                Professional Corporation
              </span>
            </div>
            <p className="text-slate-500 leading-relaxed mb-6">
              Empowering businesses and individuals through expert accounting, strategic tax planning, and dedicated advisory services.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-slate-500 hover:text-blue-600 transition-colors">{link.name}</a>
                </li>
              ))}
              <li><a href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Client Portal Login</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Our Services</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-slate-500 hover:text-blue-600 transition-colors">Corporate Tax</a></li>
              <li><a href="#services" className="text-slate-500 hover:text-blue-600 transition-colors">Personal Tax Planning</a></li>
              <li><a href="#services" className="text-slate-500 hover:text-blue-600 transition-colors">Cross-Border (US) Tax</a></li>
              <li><a href="#services" className="text-slate-500 hover:text-blue-600 transition-colors">Accounting & Bookkeeping</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Certifications</h4>
            <div className="flex flex-wrap gap-4 grayscale opacity-60">
              <div className="bg-slate-100 px-4 py-2 rounded font-bold text-xs text-slate-600">CPA ONTARIO</div>
              <div className="bg-slate-100 px-4 py-2 rounded font-bold text-xs text-slate-600">CGA CANADA</div>
              <div className="bg-slate-100 px-4 py-2 rounded font-bold text-xs text-slate-600">IRS AUTHORIZED</div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Iravani CPA Professional Corporation. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
