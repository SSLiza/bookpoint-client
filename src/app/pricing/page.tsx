import React from "react";
import Link from "next/link";
import { Check, Info } from "lucide-react";

export default function PricingPage() {
  const plans = [
    {
      name: "Sandbox Free",
      price: "$0",
      description: "For validating simple ideas and experiencing the workbench.",
      cta: "Get Started Free",
      href: "/register",
      features: [
        "1 Active Startup Profile",
        "Agentic Validation Report",
        "Limited Landing Page Copy (Hero only)",
        "Basic SWOT analysis highlights",
        "5 AI Startup Mentor messages",
        "Standard latency response"
      ]
    },
    {
      name: "Founder Pro",
      price: "$29",
      period: "/mo",
      description: "Complete strategic planning bundle for launching your project.",
      cta: "Start 7-Day Trial",
      href: "/register",
      popular: true,
      features: [
        "Unlimited Startup Profiles",
        "Deep SWOT analysis & Market demand",
        "3 Direct Competitor Analysis sheets",
        "Full Landing Page copy & FAQ structures",
        "6-slide Investor Pitch Deck outline",
        "3-Phase detailed MVP Roadmap checklists",
        "Go-To-Market campaigns and budgets list",
        "Unlimited AI Startup Mentor messages",
        "Fast premium API response time"
      ]
    },
    {
      name: "Enterprise Studio",
      price: "$149",
      period: "/mo",
      description: "For agencies, incubators, and corporate venture builders.",
      cta: "Contact Sales",
      href: "/contact",
      features: [
        "Everything in Founder Pro",
        "Collaborative shared workspace",
        "Select custom Mentor profile personas",
        "Export reports directly to PDF/JSON",
        "Dedicated account strategist support",
        "Priority API throughput limits"
      ]
    }
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Intro */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl sm:text-5xl font-black text-white">
          Plans Tailored For{" "}
          <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            Every Step
          </span>
        </h1>
        <p className="mt-4 text-base text-zinc-400">
          Start for free, validate your market hypothesis, and upgrade to unlock detailed GTM materials.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-20">
        {plans.map((plan, idx) => (
          <div 
            key={idx} 
            className={`glass p-8 rounded-3xl flex flex-col justify-between relative ${
              plan.popular ? "border-purple-500 scale-[1.02] shadow-xl shadow-purple-500/10" : ""
            }`}
          >
            {plan.popular && (
              <span className="absolute top-0 right-8 transform -translate-y-1/2 rounded-full bg-purple-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1">
                POPULAR CHOICE
              </span>
            )}
            <div>
              <h2 className="text-xl font-bold text-white mb-2">{plan.name}</h2>
              <p className="text-xs text-zinc-500 mb-6">{plan.description}</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-black text-white">{plan.price}</span>
                {plan.period && <span className="text-sm text-zinc-500">{plan.period}</span>}
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs text-zinc-300">
                    <Check className="h-4.5 w-4.5 text-purple-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={plan.href}
              className={`w-full py-3.5 rounded-xl text-center text-xs font-bold transition-all ${
                plan.popular 
                  ? "bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-md hover:opacity-95" 
                  : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>

      {/* Info notice */}
      <div className="glass p-6 rounded-2xl flex gap-4 max-w-3xl mx-auto items-center border-purple-500/10">
        <Info className="h-6 w-6 text-purple-400 shrink-0" />
        <p className="text-xs text-zinc-400 leading-relaxed">
          Need custom volume licenses or academic plans for university startup incubators? 
          We offer discounted packages for educational programs and accelerators. 
          <Link href="/contact" className="text-purple-400 hover:underline ml-1 font-semibold">Get in touch with us.</Link>
        </p>
      </div>
    </div>
  );
}
