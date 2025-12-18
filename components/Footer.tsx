import React from 'react';
import { USER_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12">
      <div className="container mx-auto px-6 text-center">
        <p className="text-slate-500 mb-4">
          Built with React, TypeScript, Tailwind CSS, and Gemini AI.
        </p>
        <p className="text-slate-600 text-sm">
          &copy; {new Date().getFullYear()} {USER_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
