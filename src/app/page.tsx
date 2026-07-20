"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Sparkles, 
  CheckCircle, 
  BookOpen, 
  TrendingUp, 
  ShieldCheck, 
  MessageSquare, 
  FileText, 
  HelpCircle, 
  ChevronRight, 
  ArrowRight,
  Zap,
  Globe
} from "lucide-react";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const features = [
    {
      icon: <TrendingUp className="h-6 w-6 text-purple-400" />,
      title: "AI Book Valuation",
      description: "Our AI pricing engine calculates suggested resale prices based on category, condition, and market demand."
    },
    {
      icon: <BookOpen className="h-6 w-6 text-blue-400" />,
      title: "Reader Guides & Synopsis",
      description: "Automatically generate structural synopses, key takeaways, and study guides for any listed book to help buyers evaluate them."
    },
    {
      icon: <FileText className="h-6 w-6 text-pink-400" />,
      title: "SEO Listing Enhancer",
      description: "Boost your listing's reach. Generates SEO titles, engaging descriptions, bullet points, and social marketplace hashtags."
    },
    {
      icon: <Zap className="h-6 w-6 text-yellow-400" />,
      title: "Social Promotional Kits",
      description: "Get copy templates for X/Twitter, Instagram, and local community boards to sell your pre-owned books fast."
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-teal-400" />,
      title: "AI Literary Expert Chat",
      description: "Ask questions about any listed book's themes, age suitability, characters, or reading level before buying."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-green-400" />,
      title: "Secure P2P Order Ledger",
      description: "Enjoy secure checkout logs, tracking exactly who purchased what and automatically updating inventory statuses."
    }
  ];

  const steps = [
    { number: "01", title: "List Book for Sale", desc: "Submit title, author, price, condition, and a brief description in seconds." },
    { number: "02", title: "Compile AI Toolkit", desc: "Run AI valuation to generate reader synopses, pricing tiers, and listing tags." },
    { number: "03", title: "Buyer Browses Catalog", desc: "Other users search, explore AI-generated synopsis guides, and buy books." },
    { number: "04", title: "Order Completed", desc: "Listing marks as sold, updating purchase history for both buyer and seller." }
  ];

  const stats = [
    { value: "45,000+", label: "Books Swapped & Sold" },
    { value: "85%", label: "Average Resale Discount" },
    { value: "100%", label: "AI Guided Listings" },
    { value: "4.9/5", label: "Bookstore Rating" }
  ];

  const pricing = [
    {
      name: "Reader Lite",
      price: "$0",
      description: "Perfect for casual readers buying books.",
      features: [
        "Browse all marketplace listings",
        "Unlimited purchases",
        "Read public AI Reader Guides",
        "List up to 3 books for sale"
      ],
      cta: "Get Started Free",
      href: "/register",
      popular: false
    },
    {
      name: "Bookstore Pro",
      price: "$9",
      period: "/month",
      description: "For active sellers who list pre-owned books regularly.",
      features: [
        "List unlimited books for sale",
        "Generate full AI Sales Booster Kits",
        "Valuation pricing analysis metrics",
        "SEO optimization and copywriting templates",
        "Ask AI Literary Expert chat assistance",
        "Featured listings on Marketplace explore page"
      ],
      cta: "Start Free Trial",
      href: "/register",
      popular: true
    },
    {
      name: "Literary Hub",
      price: "$39",
      period: "/month",
      description: "For professional second-hand bookstores & hubs.",
      features: [
        "Everything in Pro",
        "Bulk CSV inventory uploading",
        "Sales statistics and analytics reports",
        "Custom branding for bookstore pages",
        "Priority API responses",
        "Dedicated bookstore agent manager"
      ],
      cta: "Contact Sales",
      href: "/contact",
      popular: false
    }
  ];

  const faqs = [
    {
      q: "How does the AI book valuation work?",
      a: "BookPoint's AI pricing model evaluates the book based on parameters like author popularity, category scarcity, listed condition, and similar marketplace trends. It outputs a suggested pricing tier and calculates a market demand score."
    },
    {
      q: "What is the AI Book Sales Kit?",
      a: "When you list a book, you can generate a Sales Kit. Our agentic AI runs analysis to construct a reader guide/synopsis, suggests optimized titles for selling, and drafts social media copy. This makes listings more informative and sells them faster."
    },
    {
      q: "Can I chat about a book before buying it?",
      a: "Yes! Every book page contains an AI Literary Expert chat. This bot is trained on the specific book listed (using title, author, and context) and can answer thematic or suitability questions before you click buy."
    },
    {
      q: "How are transactions handled?",
      a: "BookPoint processes peer-to-peer listings by recording transactions in a secure ledger. Once a buyer clicks buy, the book's status is set to sold and both accounts receive records in their transaction logs."
    }
  ];

  return (
    <div className="flex flex-col w-full relative">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px] pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none -z-10 animate-pulse-slow"></div>

      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-xs text-purple-300 font-semibold mb-6 shadow-md shadow-purple-500/10 animate-float">
          <Sparkles className="h-3.5 w-3.5" />
          The Ultimate P2P Marketplace for Book Lovers
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.1]">
          Buy and Sell Books with{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-500 bg-clip-text text-transparent">
            AI Sales Boosters
          </span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-zinc-400 max-w-2xl">
          BookPoint utilizes agentic AI to value pre-owned books, write optimized descriptions, compile reader study guides, and answer book questions instantly.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/register"
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-purple-500/20 hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Start Selling Free
            <ArrowRight className="h-4.5 w-4.5" />
          </Link>
          <Link
            href="/explore"
            className="flex items-center gap-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-6 py-3.5 text-base font-semibold text-zinc-300 hover:text-white transition-colors"
          >
            Explore Bookstore Catalog
          </Link>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 bg-zinc-950/40 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Advanced Book Marketplace Features</h2>
            <p className="mt-4 text-zinc-400">Everything you need to list, value, promote, and purchase second-hand reading volumes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="glass glass-hover p-6 rounded-2xl transition-all duration-300 flex flex-col">
                <div className="mb-4 p-3 rounded-lg bg-zinc-900 w-fit">{f.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-zinc-450 leading-relaxed flex-grow">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">How BookPoint Works</h2>
          <p className="mt-4 text-zinc-400">Empowering peer-to-peer exchanges with state-of-the-art AI helpers.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="relative p-6 rounded-2xl bg-zinc-900/30 border border-zinc-900/50 flex flex-col">
              <div className="text-4xl font-black text-purple-500/10 mb-4">{s.number}</div>
              <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
              <p className="text-xs text-zinc-450 leading-relaxed">{s.desc}</p>
              {i < 3 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10 text-zinc-800">
                  <ChevronRight className="h-6 w-6" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-purple-950/20 via-zinc-950 to-blue-950/20 border-y border-zinc-900 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((st, i) => (
            <div key={i} className="flex flex-col gap-2">
              <span className="text-3xl sm:text-5xl font-black text-white bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">{st.value}</span>
              <span className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">{st.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Transparent Bookstore Plans</h2>
          <p className="mt-4 text-zinc-400">Upgrade your selling capacity with advanced AI tools.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricing.map((p, i) => (
            <div 
              key={i} 
              className={`glass p-8 rounded-2xl flex flex-col justify-between relative ${
                p.popular ? "border-purple-500 shadow-xl shadow-purple-500/5 scale-[1.03]" : ""
              }`}
            >
              {p.popular && (
                <span className="absolute top-0 right-6 transform -translate-y-1/2 px-3 py-1 rounded-full bg-purple-500 text-white text-[10px] font-black uppercase tracking-wider">
                  Highly Recommended
                </span>
              )}
              <div>
                <h3 className="text-lg font-bold text-white mb-2">{p.name}</h3>
                <p className="text-xs text-zinc-500 mb-6">{p.description}</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-black text-white">{p.price}</span>
                  {p.period && <span className="text-sm text-zinc-500">{p.period}</span>}
                </div>
                <ul className="space-y-4 mb-8">
                  {p.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-xs text-zinc-300">
                      <CheckCircle className="h-4 w-4 text-purple-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={p.href}
                className={`w-full py-3 rounded-lg text-center text-xs font-bold transition-all ${
                  p.popular
                    ? "bg-gradient-to-r from-purple-500 to-blue-600 text-white hover:opacity-95 shadow-md"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 bg-zinc-950/20 border-t border-zinc-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
            <p className="mt-4 text-sm text-zinc-500">Learn about our pre-owned book marketplace and AI capabilities.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="border border-zinc-900 rounded-xl bg-zinc-900/10 overflow-hidden transition-colors hover:border-zinc-800"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-sm text-white"
                >
                  <span>{faq.q}</span>
                  <HelpCircle className={`h-4.5 w-4.5 text-zinc-500 shrink-0 transition-transform ${activeFaq === idx ? "rotate-180 text-purple-400" : ""}`} />
                </button>
                {activeFaq === idx && (
                  <div className="p-5 pt-0 text-xs text-zinc-400 leading-relaxed border-t border-zinc-900/50 bg-zinc-950/30">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 text-center max-w-4xl mx-auto">
        <div className="glass p-12 rounded-3xl relative overflow-hidden border border-purple-500/20">
          <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Ready to Boost Your Book Sales?</h2>
          <p className="mt-4 text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Create an account, list your books, and let our AI valuation and reader guides maximize your marketplace listing value.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/register"
              className="rounded-lg bg-gradient-to-r from-purple-500 to-blue-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Start Listing Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
