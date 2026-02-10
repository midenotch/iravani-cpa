
import React from 'react';
import { 
  Calculator, 
  FileText, 
  BarChart3, 
  Briefcase, 
  Globe, 
  ShieldCheck,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock
} from 'lucide-react';
import { NavLink, Service, Testimonial } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'About Us', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'corp-tax',
    title: 'Corporate Tax Services',
    description: 'Expert planning and compliance to minimize your tax liability and ensure your business meets all regulatory requirements.',
    icon: <BarChart3 className="w-8 h-8" />
  },
  {
    id: 'personal-tax',
    title: 'Personal Tax Returns',
    description: 'Comprehensive tax preparation for individuals, ensuring maximum deductions and accurate filings every year.',
    icon: <Calculator className="w-8 h-8" />
  },
  {
    id: 'bookkeeping',
    title: 'Accounting & Bookkeeping',
    description: 'Full-cycle bookkeeping services that keep your financial records accurate and ready for audit or analysis at any time.',
    icon: <FileText className="w-8 h-8" />
  },
  {
    id: 'advisory',
    title: 'Business Advisory',
    description: 'Strategic consulting to help you scale your operations, manage cash flow, and navigate complex financial decisions.',
    icon: <Briefcase className="w-8 h-8" />
  },
  {
    id: 'us-tax',
    title: 'U.S. Tax Services',
    description: 'Cross-border tax expertise for Canadians with U.S. income or business interests, navigating both IRS and CRA rules.',
    icon: <Globe className="w-8 h-8" />
  },
  {
    id: 'new-biz',
    title: 'New Business Setup',
    description: 'Assistance with incorporation, business registration, and setting up efficient accounting workflows for startups.',
    icon: <ShieldCheck className="w-8 h-8" />
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    author: "M. Thompson",
    role: "Small Business Owner",
    content: "The professionalism and attention to detail at Iravani CPA are unmatched. They've been instrumental in our company's growth."
  },
  {
    id: 2,
    author: "Sara J.",
    role: "Freelance Designer",
    content: "They made tax season stress-free. I highly recommend them for anyone looking for personalized and expert tax advice."
  },
  {
    id: 3,
    author: "David L.",
    role: "Tech Startup Founder",
    content: "Navigating US-Canada cross-border tax was a nightmare until I found Sholeh. Her expertise saved us time and money."
  }
];

export const CONTACT_INFO = {
  address: "9225 Leslie St, Suite 201, Richmond Hill, ON L4B 3H6",
  phone: "(905) 508-2200",
  email: "info@iravanicpa.com",
  hours: "Mon - Fri: 9:00 AM - 5:00 PM"
};
