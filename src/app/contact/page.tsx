"use client";

import React, { useState } from "react";
import { Send, Mail, MapPin, Phone, HelpCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill out all required fields");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      toast.success("Support ticket created! We'll reply within 24 hours.");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Intro */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl sm:text-5xl font-black text-white">
          We're Here to{" "}
          <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            Help Readers & Sellers
          </span>
        </h1>
        <p className="mt-4 text-base text-zinc-400">
          Have questions about book valuations, listing creation, transactions, or account settings? Reach out and our staff will assist you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Info list */}
        <div className="space-y-6 lg:col-span-1">
          <div className="glass p-6 rounded-2xl flex items-start gap-4">
            <Mail className="h-6 w-6 text-purple-400 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-sm text-white mb-1">Email Support</h3>
              <p className="text-xs text-zinc-400 mb-1">Send us an email anytime.</p>
              <a href="mailto:support@bookpoint.com" className="text-xs text-purple-400 font-semibold hover:underline">
                support@bookpoint.com
              </a>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl flex items-start gap-4">
            <MapPin className="h-6 w-6 text-blue-400 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-sm text-white mb-1">Office Headquarters</h3>
              <p className="text-xs text-zinc-400">
                100 Pine Street, Suite 1200<br />
                San Francisco, CA 94111
              </p>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl flex items-start gap-4">
            <Phone className="h-6 w-6 text-pink-400 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-sm text-white mb-1">Call Support</h3>
              <p className="text-xs text-zinc-400 mb-1">Mon-Fri from 9am to 6pm PST.</p>
              <span className="text-xs text-zinc-300 font-semibold">+1 (555) 902-8821</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          <div className="glass p-8 rounded-3xl border border-zinc-800">
            <h2 className="text-lg font-bold text-white mb-6">Create a Support Ticket</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs text-zinc-400 font-medium">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="rounded-lg bg-zinc-900 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm text-white p-3 outline-none"
                    placeholder="Jane Doe"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs text-zinc-400 font-medium">Your Email *</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-lg bg-zinc-900 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm text-white p-3 outline-none"
                    placeholder="jane@company.com"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs text-zinc-400 font-medium">Subject</label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  className="rounded-lg bg-zinc-900 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm text-white p-3 outline-none"
                  placeholder="How can we help?"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs text-zinc-400 font-medium">Message *</label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="rounded-lg bg-zinc-900 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm text-white p-3 outline-none resize-none"
                  placeholder="Describe your request in detail..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-blue-600 font-bold text-sm text-white shadow-lg hover:opacity-95 transition-all disabled:opacity-50"
              >
                {loading ? "Sending..." : "Submit Ticket"}
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
