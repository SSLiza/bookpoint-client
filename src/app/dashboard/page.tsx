"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { bookService, orderService, authService, recommendationService } from "../../services/api";
import { Book, Order } from "../../types";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { 
  Plus, 
  Trash2, 
  BookOpen, 
  DollarSign, 
  ShoppingBag, 
  Calendar, 
  ArrowRight,
  ChevronRight,
  TrendingUp,
  Award,
  RefreshCw,
  Sparkles
} from "lucide-react";
import toast from "react-hot-toast";

export default function DashboardPage() {
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [purchases, setPurchases] = useState<Order[]>([]);
  const [sales, setSales] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("Reader");
  const [activeTab, setActiveTab] = useState<"listings" | "purchases" | "sales">("listings");
  
  // AI recommendations states
  const [recommendations, setRecommendations] = useState<{
    recommendedBooks: Array<{
      title: string;
      author: string;
      category: string;
      reason: string;
      matchScore: number;
    }>;
    basedOn: {
      wishlistCount: number;
      purchasedCount: number;
      favoriteCategories: string[];
    };
  } | null>(null);
  const [recLoading, setRecLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const user = await authService.getCurrentUser();
        setUserName(user.name);

        // Load user's listed books
        const bookList = await bookService.getAll({ mine: true });
        setBooks(bookList);

        // Load purchases
        const purchaseList = await orderService.getPurchases();
        setPurchases(purchaseList);

        // Load sales
        const saleList = await orderService.getSales();
        setSales(saleList);

        // Load personalized AI recommendations
        try {
          const recs = await recommendationService.get();
          setRecommendations(recs);
        } catch (recErr) {
          console.error("Failed to load AI recommendations:", recErr);
        } finally {
          setRecLoading(false);
        }
      } catch (err) {
        console.error("Dashboard Load Error:", err);
        authService.logout();
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router]);

  const handleDeleteBook = async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this book listing? This will also remove the generated AI Sales Kit.")) return;

    try {
      await bookService.delete(id);
      setBooks(books.filter(b => b._id !== id));
      toast.success("Listing deleted successfully");
    } catch (error) {
      toast.error("Failed to delete book listing");
    }
  };

  const handleRefreshRecommendations = async () => {
    setRecLoading(true);
    try {
      const recs = await recommendationService.refresh();
      setRecommendations(recs);
      toast.success("AI Recommendations refreshed!");
    } catch (err) {
      toast.error("Failed to refresh recommendations.");
    } finally {
      setRecLoading(false);
    }
  };

  // Metric computations
  const activeListingsCount = books.filter(b => b.status === "available").length;
  const totalEarnings = sales.reduce((sum, order) => sum + order.price, 0);
  const totalPurchasesCount = purchases.length;

  // Build last-6-months earnings chart data
  const salesChartData = useMemo(() => {
    const now = new Date();
    const months: { month: string; earnings: number; sales: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleString("default", { month: "short", year: "2-digit" });
      const monthSales = sales.filter(o => {
        const od = new Date(o.createdAt);
        return od.getFullYear() === d.getFullYear() && od.getMonth() === d.getMonth();
      });
      months.push({
        month: label,
        earnings: parseFloat(monthSales.reduce((s, o) => s + o.price, 0).toFixed(2)),
        sales: monthSales.length,
      });
    }
    return months;
  }, [sales]);

  const condBadge = (c: string) => {
    const m: Record<string, string> = {
      new: "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20",
      "like new": "text-emerald-405 bg-emerald-500/10 border border-emerald-500/20",
      excellent: "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20",
      good: "text-blue-400 bg-blue-500/10 border border-blue-500/20",
      fair: "text-amber-400 bg-amber-500/10 border border-amber-500/20",
      poor: "text-red-400 bg-red-500/10 border border-red-500/20",
    };
    return m[c?.toLowerCase()] ?? "text-zinc-400 bg-zinc-800 border border-zinc-700";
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
            <p className="text-sm font-semibold text-white">Loading Workspace</p>
            <p className="text-xs text-zinc-500 mt-1">Fetching your bookstore workspace...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 flex-grow w-full space-y-8 animate-fade-in">
      {/* ── Welcome Banner Card ── */}
      <div className="relative rounded-3xl overflow-hidden border border-zinc-800/60 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/30 via-transparent to-blue-950/20" />
        {/* Decorative elements */}
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-600/5 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-blue-600/5 blur-3xl animate-pulse-slow" />

        <div className="relative p-8 sm:p-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="space-y-2">
            <span className="text-[10px] font-black text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full uppercase tracking-widest">
              Control Panel
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Welcome back, {userName}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-450 max-w-xl leading-relaxed">
              Manage your listed books, view buyer history, analyze pricing points, and launch smart promotional copies.
            </p>
          </div>
          <Link
            href="/dashboard/new"
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-purple-500/15 hover:shadow-purple-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] shrink-0"
          >
            <Plus className="h-4 w-4" />
            List a Book
          </Link>
        </div>
      </div>

      {/* ── Metrics Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          {
            label: "Active Listings",
            value: activeListingsCount,
            icon: BookOpen,
            color: "text-purple-400 bg-purple-500/10 border border-purple-500/20 hover:border-purple-500/30",
            accent: "from-purple-500/5 to-transparent",
          },
          {
            label: "Total Earnings",
            value: `$${totalEarnings.toFixed(2)}`,
            icon: DollarSign,
            color: "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 hover:border-emerald-500/30",
            accent: "from-emerald-500/5 to-transparent",
          },
          {
            label: "Books Purchased",
            value: totalPurchasesCount,
            icon: ShoppingBag,
            color: "text-pink-400 bg-pink-500/10 border border-pink-500/20 hover:border-pink-500/30",
            accent: "from-pink-500/5 to-transparent",
          },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="glass rounded-2xl p-6 relative overflow-hidden border border-zinc-800/50 hover:border-zinc-700/60 transition-all duration-300 hover:scale-[1.01] hover:shadow-md hover:shadow-black/20 group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.accent} opacity-40`} />
            <div className="relative flex items-center gap-4.5">
              <div className={`p-3.5 rounded-xl border shrink-0 transition-colors ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-black text-white group-hover:text-purple-300 transition-colors">{stat.value}</div>
                <div className="text-[9px] uppercase font-bold text-zinc-500 tracking-widest mt-0.5">{stat.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Analytics Chart + AI Recommendations ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">

        {/* Earnings Area Chart */}
        <div className="xl:col-span-3 glass rounded-2xl border border-zinc-800/60 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Revenue Overview</p>
              <h2 className="text-base font-black text-white">Earnings — Last 6 Months</h2>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesChartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="earningsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#71717a", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#71717a", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  contentStyle={{ background: "#09090b", border: "1px solid #27272a", borderRadius: "12px", fontSize: "11px" }}
                  labelStyle={{ color: "#a1a1aa", fontWeight: 700 }}
                  formatter={(value, name) => [
                    name === "earnings" ? `$${Number(value).toFixed(2)}` : value,
                    name === "earnings" ? "Earnings" : "Sales"
                  ]}
                />
                <Area type="monotone" dataKey="earnings" stroke="#a855f7" strokeWidth={2} fill="url(#earningsGrad)" dot={{ fill: "#a855f7", r: 3 }} activeDot={{ r: 5 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          {/* Summary row */}
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-zinc-900/60">
            {[
              { label: "Total Revenue", value: `$${totalEarnings.toFixed(2)}`, color: "text-emerald-400" },
              { label: "Total Sales", value: sales.length, color: "text-purple-400" },
              { label: "Avg. per Sale", value: sales.length ? `$${(totalEarnings / sales.length).toFixed(2)}` : "$0.00", color: "text-blue-400" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className={`text-lg font-black ${s.color}`}>{s.value}</div>
                <div className="text-[9px] text-zinc-600 uppercase tracking-widest font-bold mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Smart Recommendations */}
        <div className="xl:col-span-2 glass rounded-2xl border border-zinc-800/60 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">AI Engine</p>
              <h2 className="text-base font-black text-white">Book Recommendations</h2>
            </div>
            <button
              onClick={handleRefreshRecommendations}
              disabled={recLoading}
              className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 hover:bg-purple-500/20 transition-colors disabled:opacity-40"
              title="Refresh AI Recommendations"
            >
              <RefreshCw className={`h-4 w-4 ${recLoading ? "animate-spin" : ""}`} />
            </button>
          </div>

          {recLoading ? (
            <div className="flex-1 space-y-3">
              {[1,2,3].map(i => (
                <div key={i} className="animate-pulse rounded-xl bg-zinc-900/60 h-[70px] border border-zinc-800/40" />
              ))}
            </div>
          ) : recommendations && recommendations.recommendedBooks.length > 0 ? (
            <div className="flex-1 space-y-3 overflow-y-auto max-h-64 scrollbar-none pr-1">
              {recommendations.recommendedBooks.slice(0, 5).map((book, i) => (
                <div key={i} className="flex gap-3 p-3 rounded-xl bg-zinc-900/40 border border-zinc-800/40 hover:border-purple-500/20 transition-colors group">
                  <div className="shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/20 flex items-center justify-center">
                    <BookOpen className="h-3.5 w-3.5 text-purple-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-black text-white truncate group-hover:text-purple-300 transition-colors">{book.title}</p>
                    <p className="text-[10px] text-zinc-500 truncate">by {book.author}</p>
                    <p className="text-[9px] text-zinc-600 leading-relaxed line-clamp-1 mt-0.5 italic">{book.reason}</p>
                  </div>
                  <div className="shrink-0 flex flex-col items-end justify-between">
                    <span className="text-[8px] font-black text-purple-400 bg-purple-500/10 border border-purple-500/20 px-1.5 py-0.5 rounded uppercase tracking-wide">{book.category}</span>
                    <span className="text-[9px] font-black text-emerald-400">{book.matchScore}%</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-6 gap-3">
              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white mb-1">No Recommendations Yet</p>
                <p className="text-xs text-zinc-500 max-w-[180px] leading-relaxed">Purchase or wishlist books for the AI to learn your preferences.</p>
              </div>
              <button
                onClick={handleRefreshRecommendations}
                disabled={recLoading}
                className="flex items-center gap-2 text-[10px] font-bold text-purple-400 hover:text-purple-300 transition-colors"
              >
                <RefreshCw className="h-3 w-3" /> Generate Now
              </button>
            </div>
          )}

          {recommendations && (
            <div className="mt-4 pt-4 border-t border-zinc-900/60 flex flex-wrap gap-1.5">
              {recommendations.basedOn.favoriteCategories.slice(0, 3).map((cat, i) => (
                <span key={i} className="text-[8px] font-black text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-full uppercase tracking-widest">{cat}</span>
              ))}
              {recommendations.basedOn.favoriteCategories.length === 0 && (
                <span className="text-[9px] text-zinc-600 italic">No genre history yet</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Main Workspace Tabs ── */}
      <div className="space-y-6">
        {/* Tab Headers */}
        <div className="flex border-b border-zinc-800/60 gap-4 overflow-x-auto scrollbar-none shrink-0">
          {[
            { id: "listings", label: "My Listings", count: books.length, icon: BookOpen },
            { id: "purchases", label: "Purchased Books", count: purchases.length, icon: ShoppingBag },
            { id: "sales", label: "Sales History", count: sales.length, icon: TrendingUp },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`pb-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                activeTab === t.id
                  ? "border-purple-500 text-white"
                  : "border-transparent text-zinc-500 hover:text-zinc-350"
              }`}
            >
              <t.icon className={`h-4 w-4 ${activeTab === t.id ? "text-purple-400" : "text-zinc-600"}`} />
              <span>{t.label}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${activeTab === t.id ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" : "bg-zinc-900 text-zinc-650"}`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="min-h-[300px]">
          {/* TAB 1: LISTINGS */}
          {activeTab === "listings" && (
            <div>
              {books.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {books.map((book) => (
                    <div
                      key={book._id}
                      onClick={() => router.push(`/dashboard/books/${book._id}`)}
                      className="glass rounded-2xl overflow-hidden hover:border-purple-500/25 border border-zinc-800/60 hover:shadow-lg hover:shadow-purple-500/5 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
                    >
                      <div className="p-5 space-y-4">
                        {/* Header metadata */}
                        <div className="flex gap-4 items-start justify-between">
                          <div className="flex flex-col gap-3 min-w-0">
                            <div className="flex flex-wrap gap-1.5 items-center">
                              {book.category && (
                                <span className="text-[8px] font-black text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded uppercase tracking-widest">
                                  {book.category}
                                </span>
                              )}
                              <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest border ${
                                book.status === "available"
                                  ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20"
                                  : "text-zinc-500 bg-zinc-900 border border-zinc-800"
                              }`}>
                                {book.status}
                              </span>
                            </div>
                            <h3 className="text-base font-black text-white group-hover:text-purple-300 transition-colors leading-snug truncate">
                              {book.title}
                            </h3>
                          </div>
                          <button
                            onClick={(e) => handleDeleteBook(book._id, e)}
                            className="p-2 text-zinc-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-colors shrink-0"
                            title="Delete Listing"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Mid Row: Cover preview + description */}
                        <div className="flex gap-4">
                          <div className="w-16 h-24 rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900 shrink-0 shadow-md">
                            {book.coverImage ? (
                              <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-zinc-900">
                                <BookOpen className="h-5 w-5 text-zinc-750" />
                              </div>
                            )}
                          </div>
                          <div className="space-y-1">
                            <p className="text-[10px] font-bold text-zinc-500">by {book.author}</p>
                            <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                              {book.description || "No description provided."}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer info */}
                      <div className="border-t border-zinc-900/60 bg-zinc-900/10 p-5 flex justify-between items-center text-xs">
                        <span className="text-white font-black text-sm">${book.price.toFixed(2)}</span>
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest border flex items-center gap-1 ${condBadge(book.condition)}`}>
                          <Award className="h-2.5 w-2.5" />
                          {book.condition}
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* Empty dashed card CTA */}
                  <Link
                    href="/dashboard/new"
                    className="glass border-dashed border-zinc-800 hover:border-purple-500/40 p-6 rounded-2xl flex flex-col justify-center items-center gap-4 text-center group transition-colors min-h-[200px]"
                  >
                    <div className="p-3 bg-zinc-900 group-hover:bg-purple-500/10 border border-transparent group-hover:border-purple-500/20 rounded-xl transition-all text-zinc-500 group-hover:text-purple-400">
                      <Plus className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-white mb-1">List Another Book</h4>
                      <p className="text-[10px] text-zinc-550 max-w-[190px] leading-relaxed">
                        Add a new listing, run the pricing booster & generate reader guides.
                      </p>
                    </div>
                  </Link>
                </div>
              ) : (
                <div className="glass p-14 rounded-3xl text-center flex flex-col items-center justify-center max-w-xl mx-auto border border-zinc-850">
                  <div className="p-4 bg-purple-500/10 text-purple-400 rounded-2xl w-fit mb-5 border border-purple-500/20">
                    <BookOpen className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1.5">No Book Listings Found</h3>
                  <p className="text-xs text-zinc-450 leading-relaxed max-w-sm mb-6">
                    You haven't listed any books for sale yet. Turn your bookshelves into earnings.
                  </p>
                  <Link
                    href="/dashboard/new"
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 px-5 py-3 font-bold text-xs text-white shadow-lg"
                  >
                    List Your First Book
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PURCHASES */}
          {activeTab === "purchases" && (
            <div className="glass rounded-2xl border border-zinc-800/60 overflow-hidden bg-zinc-950/20">
              {purchases.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-850 text-zinc-500 font-bold uppercase tracking-wider bg-zinc-900/20">
                        <th className="p-4.5 pl-6">Book Title</th>
                        <th className="p-4.5">Author</th>
                        <th className="p-4.5">Seller</th>
                        <th className="p-4.5">Price Paid</th>
                        <th className="p-4.5">Purchase Date</th>
                        <th className="p-4.5 pr-6 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {purchases.map((order) => (
                        <tr 
                          key={order._id}
                          className="border-b border-zinc-900 hover:bg-zinc-900/10 transition-colors group"
                        >
                          <td className="p-4.5 pl-6 font-bold text-white max-w-[200px] truncate">{order.bookTitle}</td>
                          <td className="p-4.5 text-zinc-350">{order.bookAuthor}</td>
                          <td className="p-4.5 text-zinc-350">{order.sellerName}</td>
                          <td className="p-4.5 font-black text-emerald-450">${order.price.toFixed(2)}</td>
                          <td className="p-4.5 text-zinc-500">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-zinc-650" />
                              {new Date(order.createdAt).toLocaleDateString()}
                            </span>
                          </td>
                          <td className="p-4.5 pr-6 text-right">
                            <button
                              onClick={() => router.push(`/dashboard/books/${order.bookId}`)}
                              className="inline-flex items-center gap-1.5 text-purple-400 font-bold hover:text-purple-300 transition-colors text-[11px]"
                            >
                              View Guide
                              <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-16 text-center">
                  <ShoppingBag className="h-8 w-8 text-zinc-600 mx-auto mb-3" />
                  <p className="text-sm font-bold text-zinc-400 mb-1">No Purchases Yet</p>
                  <p className="text-xs text-zinc-500 max-w-xs mx-auto leading-relaxed mb-5">
                    Browse the peer-to-peer marketplace and find quality second-hand books.
                  </p>
                  <Link href="/explore" className="text-xs text-purple-400 hover:text-purple-300 font-bold flex items-center gap-1 justify-center mx-auto w-fit">
                    Explore Books <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SALES HISTORY */}
          {activeTab === "sales" && (
            <div className="glass rounded-2xl border border-zinc-800/60 overflow-hidden bg-zinc-950/20">
              {sales.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-850 text-zinc-500 font-bold uppercase tracking-wider bg-zinc-900/20">
                        <th className="p-4.5 pl-6">Book Title</th>
                        <th className="p-4.5">Author</th>
                        <th className="p-4.5">Buyer</th>
                        <th className="p-4.5">Earnings</th>
                        <th className="p-4.5">Sold Date</th>
                        <th className="p-4.5 pr-6 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sales.map((order) => (
                        <tr 
                          key={order._id}
                          className="border-b border-zinc-900 hover:bg-zinc-900/10 transition-colors group"
                        >
                          <td className="p-4.5 pl-6 font-bold text-white max-w-[200px] truncate">{order.bookTitle}</td>
                          <td className="p-4.5 text-zinc-350">{order.bookAuthor}</td>
                          <td className="p-4.5 text-zinc-350">{order.buyerName}</td>
                          <td className="p-4.5 font-black text-emerald-450">${order.price.toFixed(2)}</td>
                          <td className="p-4.5 text-zinc-500">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-zinc-650" />
                              {new Date(order.createdAt).toLocaleDateString()}
                            </span>
                          </td>
                          <td className="p-4.5 pr-6 text-right">
                            <button
                              onClick={() => router.push(`/dashboard/books/${order.bookId}`)}
                              className="inline-flex items-center gap-1.5 text-purple-400 font-bold hover:text-purple-300 transition-colors text-[11px]"
                            >
                              Listing Hub
                              <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-16 text-center">
                  <TrendingUp className="h-8 w-8 text-zinc-600 mx-auto mb-3" />
                  <p className="text-sm font-bold text-zinc-400 mb-1">No Sales History</p>
                  <p className="text-xs text-zinc-500 max-w-xs mx-auto leading-relaxed">
                    None of your listings have been bought yet. Complete the AI sales kits to boost your search rankings!
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
