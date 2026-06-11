/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function AboutContact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please enter your Name, Email, and Message detail.');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 1200);
  };

  return (
    <div id="about-contact-section" className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 py-12 px-4 sm:px-6">
      
      {/* LEFT SECTION: About Brand Story & Contact Info */}
      <div className="bg-[#0E0E10] border border-white/10 p-6 sm:p-10 rounded-xl flex flex-col justify-between space-y-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#818cf8] font-mono font-semibold">OUR MISSION STATEMENT</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-light text-white tracking-tight mt-1">
            Engineered Protective Art
          </h2>
          <p className="text-neutral-400 text-sm mt-4 leading-relaxed">
            CaseCraft was created to provide stylish and durable phone protection for every smartphone user. We focus on premium raw materials, precision micro-fitment engineering, and modern artistic design.
          </p>
          <p className="text-neutral-400 text-sm mt-3 leading-relaxed">
            No matter what phone you own — our boutique workshop has calculated the optimal spacing, bezel offsets, and camera protective buffers specifically for your model layout.
          </p>
        </div>

        {/* Channels coordinates list */}
        <div className="space-y-4 pt-6 border-t border-neutral-850/60 font-mono text-xs">
          <div className="flex items-center gap-3 text-neutral-400">
            <div className="w-8 h-8 rounded-lg bg-neutral-950 flex items-center justify-center text-violet-400">
              <Mail size={14} />
            </div>
            <div>
              <span className="block text-[10px] text-neutral-500">EMAIL SUPPORT</span>
              <a href="mailto:support@casecraft.co" className="text-white hover:underline">support@casecraft.co</a>
            </div>
          </div>

          <div className="flex items-center gap-3 text-neutral-400">
            <div className="w-8 h-8 rounded-lg bg-neutral-950 flex items-center justify-center text-violet-400">
              <Phone size={14} />
            </div>
            <div>
              <span className="block text-[10px] text-neutral-500">VOICE SUPPORT</span>
              <a href="tel:+18005552723" className="text-white hover:underline">+1 (800) 555-CRAFT</a>
            </div>
          </div>

          <div className="flex items-center gap-3 text-neutral-400">
            <div className="w-8 h-8 rounded-lg bg-neutral-950 flex items-center justify-center text-emerald-400">
              <MessageSquare size={14} />
            </div>
            <div>
              <span className="block text-[10px] text-neutral-500">WHATSAPP DIRECT</span>
              <a href="https://wa.me/18005552723" target="_blank" rel="noreferrer" className="text-white hover:underline hover:text-emerald-400">Chat with CaseCraft Specialists</a>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT SECTION: Contact Form */}
      <div className="bg-[#0E0E10] border border-white/10 p-6 sm:p-10 rounded-xl shadow-xl relative">
        <h3 className="text-lg font-serif font-light text-white tracking-tight mb-2">
          Drop Us a Query
        </h3>
        <p className="text-neutral-405 text-xs mb-6">
          Whether you want a custom printed batch or need help tracking a shipment, our design team is happy to help!
        </p>

        {errorMsg && (
          <p className="text-[10px] text-red-400 font-mono mb-4">✗ {errorMsg}</p>
        )}

        {status === 'success' ? (
          <div id="contact-success-panel" className="py-12 text-center flex flex-col items-center justify-center animate-scale-up space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center mb-1">
              <CheckCircle2 size={24} />
            </div>
            <h4 className="text-md font-sans text-neutral-220">Inquiry Transmitted Successfully</h4>
            <p className="text-neutral-450 text-xs max-w-xs leading-relaxed mx-auto font-mono">
              Our engineering support team will review your specs and reach out within 12-24 hours. Thanks for contacting CaseCraft!
            </p>
            <button
              id="send-another-query-btn"
              onClick={() => setStatus('idle')}
              className="mt-4 text-xs font-mono text-violet-400 underline decoration-violet-500/30 hover:text-white"
            >
              Send Another Query
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendMessage} className="space-y-4 font-mono text-xs text-neutral-300">
            <div>
              <label className="text-[10px] text-zinc-500 block mb-1">YOUR NAME</label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Cooper"
                required
                className="w-full bg-black/40 border border-white/15 rounded px-3 py-2 text-neutral-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-[10px] text-zinc-500 block mb-1">EMAIL ADDRESS</label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="cooper.jane@gmail.com"
                required
                className="w-full bg-black/40 border border-white/15 rounded px-3 py-2 text-neutral-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-[10px] text-zinc-500 block mb-1">SUBJECT (OPTIONAL)</label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Custom corporate print request"
                className="w-full bg-black/40 border border-white/15 rounded px-3 py-2 text-neutral-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-[10px] text-zinc-500 block mb-1">DETAILED MESSAGE</label>
              <textarea
                id="contact-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your device inquiries or order feedback here..."
                required
                rows={3}
                className="w-full bg-black/40 border border-white/15 rounded p-3 text-neutral-200 focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <button
              id="contact-submit-btn"
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-4 rounded-sm tracking-widest uppercase transition-all duration-300 text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {status === 'submitting' ? (
                <span>Transmitting Inquiry...</span>
              ) : (
                <>
                  <span>Transmit Inquiry</span>
                  <Send size={12} />
                </>
              )}
            </button>
          </form>
        )}
      </div>

    </div>
  );
}
