import React from "react";
import { Sparkles, Brain, Award, ShieldCheck, Cpu, BookOpen } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Intro */}
      <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 mx-auto mb-6">
          <BookOpen className="h-6 w-6" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight">
          Democratizing Book Sharing &{" "}
          <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            Literary Intelligence
          </span>
        </h1>
        <p className="mt-4 text-base text-zinc-400 leading-relaxed">
          BookPoint is built by book lovers for book lovers. Our mission is to make reading affordable, promote a circular economy through pre-owned books, and enhance listings using state-of-the-art AI.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="glass p-8 rounded-2xl flex flex-col justify-between border border-zinc-800/65">
          <div>
            <div className="p-3 bg-purple-500/10 rounded-lg w-fit mb-6 text-purple-400 border border-purple-500/20">
              <Cpu className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-white mb-4">AI Sales Boosters</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Instead of generic summaries, BookPoint triggers specialized agentic flows. For every listed book, our system generates detailed pricing valuations, optimized SEO titles, bullet points, reader synopses, and social media post copy templates to help sell pre-owned items fast.
            </p>
          </div>
        </div>

        <div className="glass p-8 rounded-2xl flex flex-col justify-between border border-zinc-800/65">
          <div>
            <div className="p-3 bg-blue-500/10 rounded-lg w-fit mb-6 text-blue-400 border border-blue-500/20">
              <Brain className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-white mb-4">Literary Expert Copilots</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We've integrated an interactive conversational assistant modeled after literary analysts. The chatbot is grounded in the listed book's context, helping prospective buyers ask specific questions regarding themes, age suitability, characters, and reading levels.
            </p>
          </div>
        </div>
      </div>

      {/* Culture Values */}
      <div className="text-center border-t border-zinc-900 pt-16 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-10">Our Core Principles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-4">
            <Award className="h-8 w-8 text-purple-400 mx-auto mb-3 animate-float" />
            <h3 className="font-bold text-sm text-white mb-1">Readers First</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">We prioritize making peer-to-peer trading intuitive, cost-effective, and educational.</p>
          </div>
          <div className="p-4">
            <ShieldCheck className="h-8 w-8 text-blue-400 mx-auto mb-3 animate-float" />
            <h3 className="font-bold text-sm text-white mb-1">Sustainability</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">Promoting the reuse and recycling of book volumes to reduce paper waste and preserve our environment.</p>
          </div>
          <div className="p-4">
            <Sparkles className="h-8 w-8 text-pink-400 mx-auto mb-3 animate-float" />
            <h3 className="font-bold text-sm text-white mb-1">Empowered Listing</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">We equip individual sellers with professional-grade copy tools to attract matching buyers easily.</p>
          </div>
        </div>
      </div>

      {/* Privacy Policy */}
      <section id="privacy" className="border-t border-zinc-900 mt-20 pt-16">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-bold text-white">Privacy Policy</h2>
          </div>
          <div className="space-y-4 text-sm text-zinc-400 leading-relaxed">
            <p><strong className="text-zinc-200">Last updated: July 2025</strong></p>
            <p>BookPoint ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our peer-to-peer book marketplace.</p>
            <h3 className="text-white font-bold text-base mt-6">Information We Collect</h3>
            <p>We collect information you provide directly to us when you create an account, list a book, or make a purchase. This includes your name, email address, and any book listing details you submit.</p>
            <h3 className="text-white font-bold text-base mt-4">How We Use Your Information</h3>
            <p>We use your information to operate and improve BookPoint, facilitate transactions between buyers and sellers, generate personalized AI book recommendations, and communicate service updates.</p>
            <h3 className="text-white font-bold text-base mt-4">Data Security</h3>
            <p>We implement industry-standard security measures including encrypted connections (HTTPS), hashed passwords, and secure JWT session tokens. We do not store payment card details.</p>
            <h3 className="text-white font-bold text-base mt-4">Contact</h3>
            <p>For privacy inquiries, contact us via our <a href="/contact" className="text-purple-400 hover:underline">Contact page</a>.</p>
          </div>
        </div>
      </section>

      {/* Terms of Service */}
      <section id="terms" className="border-t border-zinc-900 mt-16 pt-16 mb-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-bold text-white">Terms of Service</h2>
          </div>
          <div className="space-y-4 text-sm text-zinc-400 leading-relaxed">
            <p><strong className="text-zinc-200">Last updated: July 2025</strong></p>
            <p>By accessing or using BookPoint, you agree to be bound by these Terms of Service. Please read them carefully before using our platform.</p>
            <h3 className="text-white font-bold text-base mt-6">Use of the Platform</h3>
            <p>BookPoint is a peer-to-peer marketplace for pre-owned books. You may only list books you own and have the legal right to sell. Fraudulent listings or misrepresentation of book condition are strictly prohibited.</p>
            <h3 className="text-white font-bold text-base mt-4">AI-Generated Content</h3>
            <p>AI-generated pricing suggestions, synopses, and promotional copy are for informational purposes only. BookPoint does not guarantee accuracy of AI outputs and sellers remain responsible for their listing descriptions.</p>
            <h3 className="text-white font-bold text-base mt-4">Transactions</h3>
            <p>All transactions between buyers and sellers are facilitated by BookPoint's order ledger. Once a purchase is confirmed, sellers are responsible for delivering the listed item in the described condition.</p>
            <h3 className="text-white font-bold text-base mt-4">Account Termination</h3>
            <p>We reserve the right to suspend or terminate accounts that violate these terms, engage in fraudulent activity, or misuse our AI generation tools.</p>
            <h3 className="text-white font-bold text-base mt-4">Contact</h3>
            <p>For terms-related questions, contact us via our <a href="/contact" className="text-purple-400 hover:underline">Contact page</a>.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
