/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Snowflake, Box, Truck, ShieldAlert, BadgeCent } from 'lucide-react';

export default function WhyChooseUs() {
  const values = [
    {
      id: 'val-mat',
      icon: Snowflake,
      accent: 'text-sky-400',
      title: 'Premium Raw Materials',
      desc: 'Selected Top-Grain Nappa leather, German non-yellowing UV polymers, ultra-thin Kevlar, or impact absorbing silicone core matrices.',
    },
    {
      id: 'val-fit',
      icon: ShieldCheck,
      accent: 'text-violet-405',
      title: 'Precision Micro Fitment',
      desc: 'Designed with precise CNC laser alignment tolerances. Fits buttons perfectly with crisp tactile feedback and raised camera bezels.',
    },
    {
      id: 'val-del',
      icon: Truck,
      accent: 'text-emerald-400',
      title: 'Express Courier Dispatch',
      desc: 'Most cases are dispatched within 24-48 hours. Orders over $50 include free trackable transit direct to your home.',
    },
    {
      id: 'val-war',
      icon: ShieldAlert,
      accent: 'text-orange-400',
      title: '1-Year Warranty Protection',
      desc: 'We replace defective cases without questions. Covered for yellowing polymers, stitching issues, or material peeling.',
    },
    {
      id: 'val-pay',
      icon: BadgeCent,
      accent: 'text-pink-400',
      title: 'Encrypted Secure Transactions',
      desc: 'Buy with confidence. 256-bit bank level SSL shields standard cards, direct net transfers, UPI gates, or Cash on Delivery options.',
    },
  ];

  return (
    <div id="why-choose-us-section" className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-12">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-xs uppercase tracking-widest text-violet-400 font-mono">TRUST PILOT ACCREDITATION</span>
        <h2 className="text-2xl sm:text-3xl font-sans font-medium text-white tracking-tight mt-1">
          Why Choose CaseCraft?
        </h2>
        <p className="text-neutral-400 text-sm mt-3">
          We combine advanced product engineering with modern aesthetics to form the ultimate smartphone defender.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {values.map((v) => {
          const Icon = v.icon;
          return (
            <div
              id={v.id}
              key={v.id}
              className="bg-neutral-900/40 border border-neutral-850 hover:border-neutral-700/50 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-10 h-10 rounded-xl bg-neutral-950 flex items-center justify-center mb-4 border border-neutral-800 ${v.accent}`}>
                <Icon size={18} />
              </div>
              <h3 className="font-sans font-medium text-white text-sm tracking-tight leading-snug">
                {v.title}
              </h3>
              <p className="text-neutral-400 text-xs mt-2.5 leading-relaxed">
                {v.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
