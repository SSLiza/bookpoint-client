"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { bookService, authService, orderService } from "../../../services/api";
import { Book } from "../../../types";
import {
  ArrowLeft,
  BookOpen,
  Award,
  DollarSign,
  User,
  Mail,
  Calendar,
  Layers,
  Sparkles,
  ShoppingBag,
  MessageSquare,
  Star,
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import toast from "react-hot-toast";

export default function PublicBookDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const bookId = params.id as string;

  const [book, setBook] = useState<Book | null>(null);
  const [relatedBooks, setRelatedBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuthAndLoad = async () => {
      try {
        const authed = await authService.isAuthenticated();
        setIsAuthenticated(authed);

        // Fetch book details (public endpoint)
        const details = await bookService.getById(bookId);
        setBook(details);

        // Fetch related books (in the same category)
        if (details.category) {
          const list = await bookService.getAll({ category: details.category });
          // Filter out the current book
          const filtered = list.filter(b => b._id !== bookId).slice(0, 4);
          setRelatedBooks(filtered);
        }
      } catch (err) {
        console.error("Failed to load public book details:", err);
        toast.error("Failed to load book listing details.");
        router.push("/explore");
      } finally {
        setLoading(false);
      }
    };
    checkAuthAndLoad();
  }, [bookId, router]);

  const handleBuyClick = async () => {
    if (!book) return;
    
    if (!isAuthenticated) {
      toast.error("Please login to purchase this book.");
      router.push(`/login?redirect=/books/${bookId}`);
      return;
    }

    if (!confirm(`Confirm purchase of "${book.title}" for ৳ ${book.price}?`)) return;

    setBuying(true);
    try {
      await orderService.buy(bookId);
      toast.success("Purchase successful! Book marked as sold.");
      const updated = await bookService.getById(bookId);
      setBook(updated);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Purchase failed.");
    } finally {
      setBuying(false);
    }
  };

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

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-5 animate-pulse">
          <div className="h-16 w-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <BookOpen className="h-7 w-7 text-purple-400" />
          </div>
          <p className="text-sm text-zinc-500">Loading Book Details...</p>
        </div>
      </div>
    );
  }

  if (!book) return null;

  // Mock Reviews
  const mockReviews = [
    { name: "Rafsan Hossain", rating: 5, date: "2 days ago", comment: "The book condition was absolutely clean, virtually like new! The seller was prompt." },
    { name: "Tasnim Anjum", rating: 4, date: "1 week ago", comment: "Very minor creases on the spine as mentioned in description, but pages are clean and readable. Happy with the price." }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 flex-grow w-full space-y-10 animate-fade-in">
      {/* Back button */}
      <button
        onClick={() => router.push("/explore")}
        className="flex items-center gap-2 text-xs font-semibold text-zinc-500 hover:text-white transition-colors group"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
        Back to Marketplace Catalog
      </button>

      {/* Overview/Hero Section */}
      <div className="relative rounded-3xl overflow-hidden border border-zinc-800/60 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/20 via-transparent to-blue-950/20" />
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-600/5 blur-3xl" />
        
        <div className="relative p-8 sm:p-10 flex flex-col md:flex-row gap-8 sm:gap-10 items-start">
          {/* Cover Media */}
          <div className="shrink-0 mx-auto md:mx-0">
            {book.coverImage ? (
              <div className="w-40 h-56 sm:w-48 sm:h-68 rounded-2xl overflow-hidden border border-zinc-700/40 shadow-2xl shadow-black/80 ring-1 ring-white/5">
                <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="w-40 h-56 sm:w-48 sm:h-68 rounded-2xl border border-zinc-750 bg-gradient-to-br from-purple-900/30 to-blue-900/20 flex items-center justify-center shadow-2xl shadow-black/80">
                <BookOpen className="h-14 w-14 text-purple-400/40" />
              </div>
            )}
          </div>

          {/* Core Info */}
          <div className="flex-grow space-y-6">
            <div className="flex flex-wrap gap-2.5">
              {book.category && (
                <span className="text-[10px] font-black text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full uppercase tracking-widest">
                  {book.category}
                </span>
              )}
              <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border flex items-center gap-1 ${condBadge(book.condition)}`}>
                <Award className="h-3 w-3" />{book.condition}
              </span>
              <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border ${book.status === "available" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/25" : "text-zinc-550 bg-zinc-900 border-zinc-800"}`}>
                {book.status === "available" ? "● Available" : "✕ Sold"}
              </span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-2 tracking-tight">{book.title}</h1>
              <p className="text-base text-zinc-400">
                by <span className="text-zinc-200 font-semibold">{book.author}</span>
              </p>
            </div>

            {/* Price Deck */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-emerald-400">৳ {book.price}</span>
              <span className="text-xs text-zinc-500 uppercase tracking-wider">P2P Listed Price</span>
            </div>

            {/* CTA action buttons */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-zinc-900/60 max-w-lg">
              {book.status === "available" ? (
                <>
                  <button
                    onClick={handleBuyClick}
                    disabled={buying}
                    className="flex-grow flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                  >
                    <ShoppingBag className="h-4.5 w-4.5" />
                    {buying ? "Processing..." : "Buy Listing Now"}
                  </button>

                  <Link
                    href={isAuthenticated ? `/dashboard/books/${bookId}` : `/login?redirect=/dashboard/books/${bookId}`}
                    className="flex items-center justify-center gap-2 rounded-xl bg-zinc-900 border border-zinc-855 hover:border-zinc-700 px-5 py-3.5 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
                  >
                    <MessageSquare className="h-4.5 w-4.5" />
                    Consult AI Literary Assistant
                  </Link>
                </>
              ) : (
                <button
                  disabled
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-zinc-900 border border-zinc-850 px-6 py-3.5 text-sm font-bold text-zinc-500"
                >
                  This listing has been sold
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Details, Specifications, & Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns (Overview & Reviews) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Section: Description */}
          <div className="glass p-8 rounded-3xl border border-zinc-850 space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-purple-400" />
              Listing Overview & Description
            </h2>
            <div className="border-t border-zinc-900/50 pt-4">
              <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                {book.description || "No description provided by the seller."}
              </p>
            </div>
          </div>

          {/* Section: Reviews / Ratings */}
          <div className="glass p-8 rounded-3xl border border-zinc-850 space-y-6">
            <div className="flex justify-between items-center border-b border-zinc-900/50 pb-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                Seller Ratings & Reviews
              </h2>
              <span className="text-xs text-zinc-400 font-semibold">
                Average Rating: {book.rating || 5.0} ★ ({book.reviewCount || 2})
              </span>
            </div>

            <div className="space-y-4">
              {mockReviews.map((r, i) => (
                <div key={i} className="p-5 rounded-2xl bg-zinc-950/20 border border-zinc-900/60">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <div>
                      <h4 className="text-sm font-bold text-white">{r.name}</h4>
                      <div className="flex gap-0.5 mt-0.5">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`h-3 w-3 ${idx < r.rating ? "fill-yellow-500 text-yellow-500" : "text-zinc-700"}`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-[10px] font-medium text-zinc-500">{r.date}</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-2">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Key Specifications */}
        <div className="lg:col-span-1 space-y-8">
          
          <div className="glass p-8 rounded-3xl border border-zinc-850 space-y-6 sticky top-24">
            <h2 className="text-lg font-bold text-white border-b border-zinc-900/50 pb-3">
              Specifications
            </h2>

            <div className="space-y-4">
              {[
                { label: "Book Author", value: book.author, icon: User },
                { label: "Book Genre", value: book.category, icon: Layers },
                { label: "Condition", value: book.condition, icon: Award },
                { label: "Publisher", value: book.publisher || "N/A", icon: BookOpen },
                { label: "Publish Year", value: book.year || "N/A", icon: Calendar },
                { label: "Stock Quantity", value: `${book.stock} copy`, icon: CheckCircle2 },
                { label: "Listed By", value: book.sellerName || "Reader", icon: User },
                { label: "Seller Contact", value: book.sellerEmail || "Hidden", icon: Mail },
              ].map((s, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs py-1.5 border-b border-zinc-900/40">
                  <span className="text-zinc-500 flex items-center gap-2">
                    <s.icon className="h-3.5 w-3.5" />
                    {s.label}
                  </span>
                  <span className="font-semibold text-zinc-350">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Section: Related items */}
      {relatedBooks.length > 0 && (
        <div className="space-y-6 pt-6">
          <div className="border-t border-zinc-900 pt-10">
            <h2 className="text-2xl font-black text-white flex items-center gap-2.5">
              <Sparkles className="h-6 w-6 text-purple-400" />
              Related Book Listings
            </h2>
            <p className="text-xs text-zinc-500 mt-1">Explore other listings in the category "{book.category}".</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {relatedBooks.map((item) => (
              <div
                key={item._id}
                onClick={() => router.push(`/books/${item._id}`)}
                className="group flex h-[450px] cursor-pointer flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/10"
              >
                {/* Cover */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-purple-600 px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                    {item.category}
                  </span>
                  <div className="absolute bottom-3 right-3 rounded-xl bg-black/70 px-4 py-2 backdrop-blur">
                    <span className="text-xl font-bold text-emerald-400">৳ {item.price}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-sm font-bold text-white transition group-hover:text-purple-400 line-clamp-2">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-zinc-550">by {item.author}</p>
                  <p className="mt-4 text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-auto pt-4 border-t border-zinc-850">
                    <button className="flex w-full items-center justify-center gap-1 rounded-xl bg-zinc-950 border border-zinc-800 py-2.5 text-xs font-semibold text-zinc-350 hover:text-white transition-colors">
                      View Details
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
