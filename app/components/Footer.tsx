"use client";

import { Pill } from "lucide-react";

const footerLinks = {
  Product: ["Drug Checker", "OCR Scanner", "AI Assistant", "Analytics"],
  Company: ["About", "Careers", "Partners", "Press"],
  Support: ["Help Center", "Documentation", "API Status", "Contact"],
  Legal: ["Privacy", "Terms", "Compliance", "Cookies"],
};

export default function Footer() {
  return (
    <footer id="footer" className="bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-teal flex items-center justify-center shadow-md">
                <Pill className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-800 tracking-tight">
                Data Dose
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed">
              The next-generation clinical decision support system for safer prescriptions.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold text-slate-800 mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-400 hover:text-teal-600 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            Copyright © {new Date().getFullYear()} Data Dose. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-slate-400 hover:text-teal-600 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-slate-400 hover:text-teal-600 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
