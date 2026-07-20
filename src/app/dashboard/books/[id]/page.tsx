"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { bookService, kitService, chatService, authService, orderService } from "../../../../services/api";
import { Book, BookSalesKit, ChatMessage, User } from "../../../../types";
import {
  ArrowLeft, Sparkles, CheckCircle2, BookOpen, TrendingUp,
  FileText, Globe, Award, Send, ShoppingBag, Share2,
  DollarSign, Tag, Users, Copy, BarChart3, Megaphone,
  Bot, Star, Calendar, Package, ChevronRight, Layers,
} from "lucide-react";
import toast from "react-hot-toast";
import { RadialBarChart, RadialBar, ResponsiveContainer } from "recharts";

export default function BookWorkbenchPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const bookId = params.id as string;
  const autoGenerate = searchParams.get("generate") === "true";

  const [book, setBook] = useState<Book | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [kit, setKit] = useState<BookSalesKit | null>(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [genStep, setGenStep] = useState(0);
  const [activeTab, setActiveTab] = useState<"overview" | "pricing" | "guide" | "seo" | "promo" | "chat">("overview");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [sendingMessage, setSendingMessage] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadBookAndAuth = async () => {
      try {
        const userDetails = await authService.getCurrentUser();
        setCurrentUser(userDetails);
        const details = await bookService.getById(bookId);
        setBook(details);
        try {
          const salesKit = await kitService.getByBookId(bookId);
          setKit(salesKit);
        } catch {
          if (autoGenerate && details.sellerId === userDetails.id) {
            handleGenerateKit();
          }
        }
      } catch (err) {
        toast.error("Failed to load book listing");
        router.push("/dashboard");
      } finally {
        setLoading(false);
      }
    };
    const checkAndLoad = async () => {
      const authed = await authService.isAuthenticated();
      if (!authed) { router.push("/login"); return; }
      loadBookAndAuth();
    };
    checkAndLoad();
  }, [bookId, router, autoGenerate]);

  useEffect(() => {
    if (activeTab === "chat" && bookId) {
      const loadChat = async () => {
        try {
          const session = await chatService.getSession(bookId);
          setChatMessages(session.messages);
          setSuggestions(["What are the main themes?", "Is it suitable for teens?", "Write a short synopsis?"]);
        } catch (err) {
          console.error("Failed to load chat session", err);
        }
      };
      loadChat();
    }
  }, [activeTab, bookId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const handleGenerateKit = async () => {
    setGenerating(true);
    setGenStep(1);
    const t1 = setTimeout(() => setGenStep(2), 2000);
    const t2 = setTimeout(() => setGenStep(3), 4000);
    try {
      const generated = await kitService.generate(bookId);
      setKit(generated);
      toast.success("AI Sales & Reader's Kit compiled!");
      setActiveTab("pricing");
    } catch {
      toast.error("AI Kit generation failed.");
    } finally {
      clearTimeout(t1); clearTimeout(t2);
      setGenerating(false); setGenStep(0);
    }
  };

  const handleBuyBook = async () => {
    if (!book || buying) return;
    if (!confirm(`Confirm purchase of "${book.title}" for $${book.price.toFixed(2)}?`)) return;
    setBuying(true);
    try {
      await orderService.buy(bookId);
      toast.success("Book purchased! Listing marked as sold.");
      const details = await bookService.getById(bookId);
      setBook(details);
      router.push("/dashboard");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Purchase failed.");
    } finally {
      setBuying(false);
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || sendingMessage) return;
    setChatInput("");
    setSendingMessage(true);
    const localMsg: ChatMessage = { sender: "user", text: textToSend, createdAt: new Date().toISOString() };
    setChatMessages(prev => [...prev, localMsg]);
    try {
      const response = await chatService.sendMessage(bookId, textToSend);
      setChatMessages(prev => [...prev, response.message]);
      setSuggestions(response.suggestions || []);
    } catch {
      toast.error("Failed to get AI response");
    } finally {
      setSendingMessage(false);
    }
  };

  const copyToClipboard = (text: string, label = "Text") => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied!`);
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-5">
          <div className="relative">
            <div className="h-16 w-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <BookOpen className="h-7 w-7 text-purple-400" />
            </div>
            <div className="absolute -inset-1 rounded-2xl border-2 border-t-purple-500 border-r-purple-500/30 border-b-transparent border-l-transparent animate-spin" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-white">Loading Workbench</p>
            <p className="text-xs text-zinc-500 mt-1">Fetching book details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!book || !currentUser) return null;

  const isSeller = book.sellerId === currentUser.id;

  const demandScore = kit?.pricing?.score ?? 0;
  const scoreData = kit?.pricing
    ? [{ name: "score", value: demandScore, fill: "#a855f7" }, { name: "max", value: 100, fill: "#18181b" }]
    : [];

  const tabs = [
    { id: "overview", name: "Overview", icon: BookOpen, requiresKit: false, sellerOnly: false },
    { id: "pricing", name: "Pricing Booster", icon: BarChart3, requiresKit: true, sellerOnly: true },
    { id: "guide", name: "Reader's Guide", icon: FileText, requiresKit: true, sellerOnly: false },
    { id: "seo", name: "SEO Optimizer", icon: Globe, requiresKit: true, sellerOnly: true },
    { id: "promo", name: "Promo Posts", icon: Megaphone, requiresKit: true, sellerOnly: true },
    { id: "chat", name: "AI Literary Expert", icon: Bot, requiresKit: false, sellerOnly: false },
  ];
  const visibleTabs = tabs.filter(t => !t.sellerOnly || isSeller);

  const condBadge = (c: string) => {
    const m: Record<string, string> = {
      new: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
      "like new": "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
      excellent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
      good: "text-blue-400 bg-blue-500/10 border-blue-500/25",
      fair: "text-amber-400 bg-amber-500/10 border-amber-500/25",
      poor: "text-red-400 bg-red-500/10 border-red-500/25",
    };
    return m[c?.toLowerCase()] ?? "text-zinc-400 bg-zinc-800 border-zinc-700";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 flex-grow w-full">

      {/* Back */}
      <button
        onClick={() => router.push(isSeller ? "/dashboard" : "/explore")}
        className="flex items-center gap-2 text-xs font-semibold text-zinc-500 hover:text-white transition-colors mb-8 group"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
        Back to {isSeller ? "Dashboard" : "Marketplace"}
      </button>

      {/* Hero Header */}
      <div className="relative rounded-3xl overflow-hidden mb-8 border border-zinc-800/60">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/40 via-transparent to-blue-950/25" />
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-600/8 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-blue-600/8 blur-3xl" />

        <div className="relative p-7 sm:p-10 flex flex-col sm:flex-row gap-7 items-start">
          {/* Cover */}
          <div className="shrink-0">
            {book.coverImage ? (
              <div className="w-28 h-40 sm:w-36 sm:h-52 rounded-2xl overflow-hidden border border-zinc-700/50 shadow-2xl shadow-black/60 ring-1 ring-white/5">
                <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="w-28 h-40 sm:w-36 sm:h-52 rounded-2xl border border-zinc-700/50 bg-gradient-to-br from-purple-900/40 to-blue-900/30 flex items-center justify-center shadow-2xl shadow-black/60">
                <BookOpen className="h-10 w-10 text-purple-400/50" />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-grow min-w-0">
            <div className="flex flex-wrap gap-2 mb-4">
              {book.category && (
                <span className="text-[10px] font-black text-purple-400 bg-purple-500/10 border border-purple-500/25 px-2.5 py-1 rounded-full uppercase tracking-widest">
                  {book.category}
                </span>
              )}
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border flex items-center gap-1.5 ${condBadge(book.condition)}`}>
                <Award className="h-2.5 w-2.5" />{book.condition}
              </span>
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border ${book.status === "available" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/25" : "text-zinc-500 bg-zinc-900 border-zinc-800"}`}>
                {book.status === "available" ? "● Available" : "✕ Sold"}
              </span>
              {kit && (
                <span className="text-[10px] font-black text-blue-400 bg-blue-500/10 border border-blue-500/25 px-2.5 py-1 rounded-full uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="h-2.5 w-2.5" />AI Kit Ready
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-1.5">{book.title}</h1>
            <p className="text-sm text-zinc-400 mb-5">
              by <span className="text-zinc-200 font-semibold">{book.author}</span>
              {book.publisher && <> &nbsp;·&nbsp; {book.publisher}</>}
              {book.year && <> &nbsp;·&nbsp; {book.year}</>}
            </p>

            <div className="flex flex-wrap items-center gap-5 text-xs">
              <div className="flex items-center gap-1.5">
                <DollarSign className="h-3.5 w-3.5 text-purple-400" />
                <span className="text-white font-black text-lg">${book.price.toFixed(2)}</span>
              </div>
              {book.language && (
                <div className="flex items-center gap-1.5 text-zinc-400">
                  <Globe className="h-3.5 w-3.5 text-blue-400" />
                  <span>{book.language}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 text-zinc-400">
                <Users className="h-3.5 w-3.5 text-emerald-400" />
                <span>by <span className="text-zinc-200">{isSeller ? "You" : book.sellerName}</span></span>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="shrink-0 flex flex-col gap-3 sm:items-end">
            {isSeller && !kit && !generating && (
              <button onClick={handleGenerateKit} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all hover:scale-[1.02] active:scale-[0.98]">
                <Sparkles className="h-4 w-4 animate-float" />Generate AI Kit
              </button>
            )}
            {isSeller && kit && (
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/25 px-4 py-2.5 rounded-xl">
                <CheckCircle2 className="h-4 w-4" />AI Kit Active
              </div>
            )}
            {!isSeller && book.status === "available" && (
              <button onClick={handleBuyBook} disabled={buying} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50">
                {buying ? (<><div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />Processing...</>) : (<><ShoppingBag className="h-4 w-4" />Buy for ${book.price.toFixed(2)}</>)}
              </button>
            )}
            {!isSeller && book.status === "sold" && (
              <div className="flex items-center gap-2 text-xs text-zinc-500 font-bold bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-xl">
                <Package className="h-4 w-4" />Listing Sold
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Generation Overlay */}
      {generating && (
        <div className="glass border border-purple-500/25 p-10 rounded-3xl text-center max-w-lg mx-auto my-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-zinc-900 rounded-t-3xl overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-700" style={{ width: `${(genStep / 3) * 100}%` }} />
          </div>
          <div className="relative mx-auto mb-6 w-16 h-16">
            <div className="absolute inset-0 rounded-2xl bg-purple-500/20 animate-ping" />
            <div className="relative h-16 w-16 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
              <Sparkles className="h-7 w-7 text-purple-400 animate-spin" />
            </div>
          </div>
          <h3 className="text-xl font-black text-white mb-2">Analyzing Book Value & Context</h3>
          <p className="text-xs text-zinc-500 max-w-xs mx-auto mb-8 leading-relaxed">BookPoint AI is generating your complete sales boost assets. Please wait.</p>
          <ul className="space-y-4 max-w-xs mx-auto text-left">
            {[{ label: "Book Valuation & Suggested Price", step: 1 }, { label: "Synopsis & Study Guide Creator", step: 2 }, { label: "SEO Enhancer & Promo Posts", step: 3 }].map(({ label, step }) => {
              const done = genStep > step; const active = genStep === step;
              return (
                <li key={step} className="flex items-center gap-3 text-sm">
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center border text-[10px] font-bold shrink-0 transition-all ${done ? "bg-purple-500 border-purple-500 text-white" : active ? "border-purple-500/60 bg-purple-500/10 text-purple-400 animate-pulse" : "bg-zinc-950 border-zinc-800 text-zinc-600"}`}>
                    {done ? "✓" : step}
                  </div>
                  <span className={`font-semibold ${done ? "text-zinc-300" : active ? "text-purple-300" : "text-zinc-600"}`}>{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Main Layout */}
      {!generating && (
        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* Sidebar */}
          <div className="w-full lg:w-56 shrink-0 space-y-3">
            <div className="glass rounded-2xl p-2 border border-zinc-800/50 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-1 scrollbar-none">
              {visibleTabs.map(t => {
                const disabled = t.requiresKit && !kit;
                const isActive = activeTab === t.id;
                const Icon = t.icon;
                return (
                  <button key={t.id} disabled={disabled} onClick={() => setActiveTab(t.id as any)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-3 group ${isActive ? "bg-purple-500/15 text-purple-300 border border-purple-500/25" : disabled ? "opacity-30 cursor-not-allowed text-zinc-600" : "text-zinc-500 hover:bg-zinc-800/60 hover:text-zinc-200"}`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-purple-400" : "text-zinc-600 group-hover:text-zinc-400"}`} />
                    <span className="leading-tight">{t.name}</span>
                    {t.requiresKit && !kit && <span className="ml-auto text-[8px] bg-zinc-900 text-zinc-600 px-1.5 py-0.5 rounded font-bold">AI</span>}
                    {isActive && <ChevronRight className="ml-auto h-3 w-3 text-purple-400 hidden lg:block" />}
                  </button>
                );
              })}
            </div>
            {isSeller && !kit && (
              <div className="glass rounded-2xl p-4 border border-purple-500/15 text-center">
                <Sparkles className="h-5 w-5 text-purple-400 mx-auto mb-2" />
                <p className="text-[10px] text-zinc-500 leading-relaxed mb-3">Generate AI-powered sales assets for this listing</p>
                <button onClick={handleGenerateKit} className="w-full text-[10px] font-bold py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-600 text-white hover:opacity-90 transition-opacity">
                  Compile AI Kit
                </button>
              </div>
            )}
          </div>

          {/* Content + optional buyer sidebar */}
          <div className="flex-grow w-full flex flex-col md:flex-row gap-6 min-w-0">

            {/* Tab Panel */}
            <div className="flex-grow glass rounded-3xl border border-zinc-800/50 min-h-[520px] overflow-hidden">
              {/* Panel header */}
              <div className="px-7 pt-6 pb-5 border-b border-zinc-800/40 flex items-center gap-3">
                {(() => {
                  const ct = visibleTabs.find(t => t.id === activeTab);
                  const Icon = ct?.icon ?? BookOpen;
                  return (
                    <>
                      <div className="h-8 w-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-white">{ct?.name}</p>
                        <p className="text-[10px] text-zinc-600">{book.title}</p>
                      </div>
                    </>
                  );
                })()}
              </div>

              <div className="p-7">

                {/* OVERVIEW */}
                {activeTab === "overview" && (
                  <div className="space-y-7">
                    <div>
                      <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Description</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed whitespace-pre-wrap bg-zinc-900/30 p-5 rounded-2xl border border-zinc-800/40">
                        {book.description || "No description provided."}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Book Details</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {[
                          { label: "Listed Price", value: `$${book.price.toFixed(2)}`, accent: "text-purple-400", icon: DollarSign },
                          { label: "Condition", value: book.condition, accent: "text-blue-400", icon: Award },
                          { label: "Category", value: book.category || "—", accent: "text-amber-400", icon: Tag },
                          ...(book.language ? [{ label: "Language", value: book.language, accent: "text-emerald-400", icon: Globe }] : []),
                          ...(book.year ? [{ label: "Published", value: String(book.year), accent: "text-rose-400", icon: Calendar }] : []),
                          { label: "Stock", value: `${book.stock ?? 1} copies`, accent: (book.stock ?? 1) > 0 ? "text-emerald-400" : "text-red-400", icon: Package },
                        ].map(({ label, value, accent, icon: Icon }) => (
                          <div key={label} className="bg-zinc-900/30 border border-zinc-800/40 p-4 rounded-xl">
                            <div className="flex items-center gap-1.5 mb-1.5">
                              <Icon className={`h-3 w-3 ${accent}`} />
                              <span className="text-[9px] font-black text-zinc-600 uppercase tracking-wider">{label}</span>
                            </div>
                            <span className={`text-sm font-bold ${accent}`}>{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    {!isSeller && kit?.guide && (
                      <div className="border border-blue-500/15 rounded-2xl p-5 bg-blue-950/10">
                        <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
                          <BookOpen className="h-4 w-4 text-blue-400" />AI Synopsis
                        </h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">{kit.guide.synopsis}</p>
                        <button onClick={() => setActiveTab("guide")} className="mt-3 text-[10px] text-blue-400 font-semibold hover:text-blue-300 flex items-center gap-1">
                          Full Reader's Guide <ChevronRight className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                    {isSeller && !kit && (
                      <div className="bg-gradient-to-br from-purple-950/30 to-blue-950/20 border border-purple-800/20 p-7 rounded-2xl text-center">
                        <div className="h-12 w-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-4">
                          <Sparkles className="h-6 w-6 text-purple-400" />
                        </div>
                        <h3 className="font-black text-base text-white mb-2">AI Sales Toolkit Not Generated</h3>
                        <p className="text-xs text-zinc-500 mb-5 max-w-sm mx-auto leading-relaxed">Auto-valuate, generate synopsis, SEO tags, and social posts in one click.</p>
                        <button onClick={handleGenerateKit} className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-600 text-sm font-bold rounded-xl text-white shadow-lg shadow-purple-500/15 hover:scale-[1.02] transition-transform">
                          Compile AI Sales Kit
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* PRICING */}
                {activeTab === "pricing" && kit?.pricing && (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 bg-zinc-900/20 rounded-2xl border border-zinc-800/40">
                      <div className="flex flex-col items-center justify-center">
                        <div className="h-36 w-36 relative flex items-center justify-center">
                          <ResponsiveContainer width="100%" height="100%">
                            <RadialBarChart cx="50%" cy="50%" innerRadius="65%" outerRadius="100%" barSize={10} data={scoreData} startAngle={90} endAngle={-270}>
                              <RadialBar background dataKey="value" cornerRadius={5} />
                            </RadialBarChart>
                          </ResponsiveContainer>
                          <div className="absolute flex flex-col items-center">
                            <span className="text-3xl font-black text-white">{kit.pricing.score}</span>
                            <span className="text-[8px] uppercase tracking-widest text-zinc-500 font-bold">/ 100</span>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-purple-400 mt-2">Market Demand Score</span>
                        <span className="text-[10px] text-zinc-500 mt-0.5">{kit.pricing.demandRating}</span>
                      </div>
                      <div className="sm:col-span-2 flex flex-col justify-center gap-4">
                        <h3 className="text-base font-black text-white">AI Valuation Analysis</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-zinc-900/60 rounded-xl p-4 border border-zinc-800/60">
                            <span className="text-[10px] font-black text-zinc-600 uppercase tracking-wider block mb-1">Suggested Retail</span>
                            <span className="text-2xl font-black text-white">${kit.pricing.suggestedPrice.toFixed(2)}</span>
                          </div>
                          <div className="bg-purple-500/5 rounded-xl p-4 border border-purple-500/15">
                            <span className="text-[10px] font-black text-zinc-600 uppercase tracking-wider block mb-1">Your Listed Price</span>
                            <span className="text-2xl font-black text-purple-400">${book.price.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Resale Value by Condition</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                        {kit.pricing.pricingTiers.map(tier => (
                          <div key={tier.condition} className="bg-zinc-900/40 p-4 rounded-xl border border-zinc-800/50 text-center hover:border-purple-500/20 transition-colors group">
                            <span className="text-[9px] font-black text-zinc-500 uppercase tracking-wider block mb-2">{tier.condition}</span>
                            <span className="text-base font-black text-white group-hover:text-purple-300 transition-colors">${tier.averagePrice.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Valuation Factors</h3>
                      <ul className="space-y-2.5">
                        {kit.pricing.valuationFactors.map((factor, idx) => (
                          <li key={idx} className="text-xs text-zinc-400 flex items-start gap-3 bg-zinc-900/20 px-4 py-3 rounded-xl border border-zinc-800/30">
                            <TrendingUp className="h-3.5 w-3.5 text-purple-400 mt-0.5 shrink-0" />
                            <span>{factor}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* GUIDE */}
                {activeTab === "guide" && kit?.guide && (
                  <div className="space-y-7">
                    <div>
                      <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">AI Book Synopsis</h3>
                      <div className="relative bg-zinc-900/30 border border-zinc-800/40 p-5 rounded-2xl">
                        <BookOpen className="absolute top-4 right-4 h-4 w-4 text-zinc-700" />
                        <p className="text-sm text-zinc-300 leading-relaxed pr-6">{kit.guide.synopsis}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Key Takeaways & Themes</h3>
                        <ul className="space-y-2.5">
                          {kit.guide.keyTakeaways.map((point, idx) => (
                            <li key={idx} className="text-xs text-zinc-400 flex items-start gap-3">
                              <span className="h-5 w-5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center text-[9px] font-black shrink-0 mt-0.5">{idx + 1}</span>
                              <span className="leading-relaxed">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-5">
                        <div>
                          <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Target Reader Group</h3>
                          <div className="bg-zinc-900/30 border border-zinc-800/40 p-4 rounded-xl">
                            <Users className="h-4 w-4 text-amber-400 mb-2" />
                            <p className="text-xs text-zinc-400 leading-relaxed">{kit.guide.targetAudience}</p>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Recommended For</h3>
                          <ul className="space-y-2">
                            {kit.guide.recommendedFor.map((rec, idx) => (
                              <li key={idx} className="flex items-center gap-2.5 text-xs text-zinc-400">
                                <Star className="h-3 w-3 text-purple-400 shrink-0" />
                                <span>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SEO */}
                {activeTab === "seo" && kit?.enhancement && (
                  <div className="space-y-7">
                    <div>
                      <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Recommended SEO Title</h3>
                      <div className="bg-zinc-900/30 border border-zinc-800/40 p-4 rounded-xl flex items-center justify-between gap-4">
                        <span className="text-sm font-bold text-white leading-snug">{kit.enhancement.seoTitle}</span>
                        <button onClick={() => copyToClipboard(kit.enhancement?.seoTitle || "", "SEO title")} className="shrink-0 flex items-center gap-1.5 text-[10px] text-purple-400 font-bold hover:text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1.5 rounded-lg transition-colors">
                          <Copy className="h-3 w-3" />Copy
                        </button>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Enhanced Listing Description</h3>
                      <div className="bg-zinc-900/30 border border-zinc-800/40 p-5 rounded-2xl relative">
                        <p className="text-xs text-zinc-400 leading-relaxed mb-8">{kit.enhancement.enhancedDescription}</p>
                        <button onClick={() => copyToClipboard(kit.enhancement?.enhancedDescription || "", "Description")} className="absolute bottom-4 right-4 flex items-center gap-1.5 text-[10px] text-purple-400 font-bold hover:text-purple-300 bg-zinc-900 border border-zinc-800 px-2.5 py-1.5 rounded-lg transition-colors">
                          <Copy className="h-3 w-3" />Copy
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Key Selling Points</h3>
                        <ul className="space-y-2.5">
                          {kit.enhancement.sellingPoints.map((point, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-400">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 mt-0.5 shrink-0" /><span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Hashtags</h3>
                        <div className="flex flex-wrap gap-2">
                          {kit.enhancement.tags.map((tag, i) => (
                            <button key={i} onClick={() => copyToClipboard(`#${tag}`, `#${tag}`)} className="text-[11px] bg-zinc-900/60 border border-zinc-800/60 text-zinc-300 hover:border-purple-500/30 hover:text-purple-300 px-3 py-1.5 rounded-lg transition-colors font-medium">
                              #{tag}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* PROMO */}
                {activeTab === "promo" && kit?.promo && (
                  <div className="space-y-7">
                    <div>
                      <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Marketing Strategy</h3>
                      <div className="bg-zinc-900/30 border border-zinc-800/40 p-5 rounded-2xl flex gap-3">
                        <Megaphone className="h-5 w-5 text-purple-400 mt-0.5 shrink-0" />
                        <p className="text-xs text-zinc-400 leading-relaxed">{kit.promo.strategy}</p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Social Posts</h3>
                      <div className="space-y-4">
                        {kit.promo.socialPosts.map((post, idx) => {
                          const colors: Record<string, string> = {
                            Twitter: "text-sky-400 bg-sky-500/10 border-sky-500/20",
                            Instagram: "text-pink-400 bg-pink-500/10 border-pink-500/20",
                            Facebook: "text-blue-400 bg-blue-500/10 border-blue-500/20",
                            LinkedIn: "text-blue-300 bg-blue-400/10 border-blue-400/20",
                          };
                          const cc = colors[post.platform] ?? "text-purple-400 bg-purple-500/10 border-purple-500/20";
                          return (
                            <div key={idx} className="bg-zinc-900/30 border border-zinc-800/40 p-5 rounded-2xl hover:border-zinc-700/50 transition-colors">
                              <div className="flex items-center justify-between mb-4">
                                <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg border ${cc}`}>{post.platform}</span>
                                <button onClick={() => copyToClipboard(post.content, `${post.platform} post`)} className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-bold hover:text-purple-400 transition-colors">
                                  <Share2 className="h-3 w-3" />Copy
                                </button>
                              </div>
                              <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    {kit.promo.promoAngles && kit.promo.promoAngles.length > 0 && (
                      <div>
                        <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Promo Angles</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {kit.promo.promoAngles.map((angle, i) => (
                            <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-400 bg-zinc-900/20 p-3 rounded-xl border border-zinc-800/30">
                              <Layers className="h-3.5 w-3.5 text-amber-400 mt-0.5 shrink-0" /><span>{angle}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* CHAT */}
                {activeTab === "chat" && (
                  <div className="flex flex-col" style={{ height: "500px" }}>
                    <div className="flex-grow overflow-y-auto space-y-4 pr-1 mb-4 scrollbar-none">
                      {chatMessages.length === 0 && !sendingMessage && (
                        <div className="h-full flex flex-col items-center justify-center gap-4 text-center py-8">
                          <div className="h-14 w-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                            <Bot className="h-7 w-7 text-purple-400" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-white">AI Literary Expert</p>
                            <p className="text-xs text-zinc-500 mt-1 max-w-xs leading-relaxed">Ask me anything about this book — themes, synopsis, suitability, recommendations.</p>
                          </div>
                          <div className="flex flex-wrap gap-2 justify-center max-w-sm">
                            {suggestions.map((sug, i) => (
                              <button key={i} onClick={() => handleSendMessage(sug)} className="px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 hover:border-purple-500/40 text-zinc-400 hover:text-purple-300 transition-colors text-[10px] font-semibold">{sug}</button>
                            ))}
                          </div>
                        </div>
                      )}
                      {chatMessages.map((msg, idx) => {
                        const isAI = msg.sender === "ai";
                        return (
                          <div key={idx} className={`flex ${isAI ? "justify-start" : "justify-end"}`}>
                            {isAI && (
                              <div className="h-7 w-7 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mr-2.5 mt-0.5 shrink-0">
                                <Bot className="h-3.5 w-3.5 text-purple-400" />
                              </div>
                            )}
                            <div className={`max-w-[75%] rounded-2xl p-4 text-xs leading-relaxed ${isAI ? "bg-zinc-900/60 text-zinc-300 border border-zinc-800/50 rounded-tl-sm" : "bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-md shadow-purple-500/10 rounded-tr-sm"}`}>
                              <div className="whitespace-pre-wrap">{msg.text}</div>
                              <span className="block text-[9px] mt-1.5 opacity-50">{new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                            </div>
                          </div>
                        );
                      })}
                      {sendingMessage && (
                        <div className="flex justify-start">
                          <div className="h-7 w-7 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mr-2.5 mt-0.5 shrink-0">
                            <Bot className="h-3.5 w-3.5 text-purple-400" />
                          </div>
                          <div className="rounded-2xl rounded-tl-sm p-4 bg-zinc-900/60 border border-zinc-800/50 flex items-center gap-1.5">
                            {[0, 0.15, 0.3].map((delay, i) => (
                              <div key={i} className="h-2 w-2 animate-bounce rounded-full bg-purple-400/60" style={{ animationDelay: `${delay}s` }} />
                            ))}
                          </div>
                        </div>
                      )}
                      <div ref={chatEndRef} />
                    </div>
                    {chatMessages.length > 0 && suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {suggestions.map((sug, i) => (
                          <button key={i} onClick={() => handleSendMessage(sug)} className="px-3 py-1.5 rounded-full bg-zinc-900/60 border border-zinc-800 hover:border-purple-500/30 text-zinc-500 hover:text-purple-300 transition-colors text-[10px] font-semibold">{sug}</button>
                        ))}
                      </div>
                    )}
                    <form onSubmit={e => { e.preventDefault(); handleSendMessage(chatInput); }} className="flex gap-2.5">
                      <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)}
                        className="flex-grow rounded-xl bg-zinc-900/60 border border-zinc-800 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 text-xs text-white p-3.5 outline-none placeholder:text-zinc-600 transition-colors"
                        placeholder="Ask the AI literary expert anything about this book..." />
                      <button type="submit" disabled={sendingMessage || !chatInput.trim()} className="px-4 py-3 bg-gradient-to-r from-purple-500 to-blue-600 rounded-xl text-white font-bold text-xs disabled:opacity-40 flex items-center justify-center shrink-0 hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-md shadow-purple-500/15">
                        <Send className="h-4 w-4" />
                      </button>
                    </form>
                  </div>
                )}

              </div>
            </div>

            {/* Buyer sidebar */}
            {!isSeller && (
              <div className="w-full md:w-72 shrink-0 space-y-4">
                <div className="glass rounded-3xl border border-zinc-800/50 overflow-hidden">
                  <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/15 px-6 pt-6 pb-4 border-b border-zinc-800/40">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-3">Marketplace Transaction</span>
                    <div className="flex items-end gap-2">
                      <span className="text-4xl font-black text-white">${book.price.toFixed(2)}</span>
                      <span className="text-xs text-zinc-500 mb-1.5">USD</span>
                    </div>
                    <span className={`text-[10px] font-semibold mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${condBadge(book.condition)}`}>
                      <Award className="h-2.5 w-2.5" />{book.condition} condition
                    </span>
                  </div>
                  <div className="p-6 space-y-4">
                    {book.status === "available" ? (
                      <button onClick={handleBuyBook} disabled={buying} className="w-full py-3.5 bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-purple-500/15 flex items-center justify-center gap-2.5 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50">
                        {buying ? (<><div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />Processing...</>) : (<><ShoppingBag className="h-4 w-4" />Buy Now</>)}
                      </button>
                    ) : (
                      <div className="w-full py-3.5 bg-zinc-900 border border-zinc-800 text-zinc-600 rounded-xl text-sm font-bold text-center flex items-center justify-center gap-2">
                        <Package className="h-4 w-4" />Listing Sold
                      </div>
                    )}
                    <p className="text-[10px] text-zinc-600 leading-relaxed text-center">Peer-to-peer transaction. Finalized immediately upon purchase.</p>
                  </div>
                </div>
                <div className="glass p-5 rounded-3xl border border-zinc-800/50">
                  <h4 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-3">Seller</h4>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-zinc-700/50 flex items-center justify-center text-sm font-black text-purple-300">
                      {book.sellerName?.[0]?.toUpperCase() ?? "?"}
                    </div>
                    <div>
                      <span className="text-sm text-white font-bold block">{book.sellerName}</span>
                      <span className="text-[10px] text-zinc-500">BookPoint Marketplace</span>
                    </div>
                  </div>
                  {book.createdAt && (
                    <div className="mt-3 pt-3 border-t border-zinc-800/40 flex items-center gap-2 text-[10px] text-zinc-600">
                      <Calendar className="h-3 w-3" />Listed {new Date(book.createdAt).toLocaleDateString()}
                    </div>
                  )}
                </div>
                {kit && (
                  <div className="glass p-5 rounded-3xl border border-blue-500/15">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="h-4 w-4 text-blue-400" />
                      <span className="text-xs font-bold text-white">AI Kit Available</span>
                    </div>
                    <p className="text-[10px] text-zinc-500 leading-relaxed">This listing has an AI Reader's Guide. View it in the Reader's Guide tab.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
