
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  id: number;
  author: string;
  role: string;
  content: string;
}

export interface NavLink {
  name: string;
  href: string;
}
