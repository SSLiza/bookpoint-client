"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { bookService, authService } from "../../../services/api";
import { Book } from "../../../types";
import { 
  ArrowLeft, 
  Trash2, 
  Eye, 
  Plus, 
  BookOpen, 
  Award, 
  Tag
} from "lucide-react";
import toast from "react-hot-toast";

export default function ManageItemsPage() {
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const authed = await authService.isAuthenticated();
        if (!authed) {
          toast.error("Please login to manage items.");
          router.push("/login?redirect=/items/manage");
          return;
        }
        setCheckingAuth(false);

        // Load user's listed books
        const bookList = await bookService.getAll({ mine: true });
        setBooks(bookList);
      } catch (err) {
        console.error("Manage Listings Load Error:", err);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router]);

  const handleDeleteBook = async (id: string) => {
    if (!confirm("Are you sure you want to delete this book listing? This action cannot be undone.")) return;

    try {
      await bookService.delete(id);
      setBooks(books.filter(b => b._id !== id));
      toast.success("Listing deleted successfully");
    } catch (error) {
      toast.error("Failed to delete book listing");
    }
  };

  const condBadge = (c: string) => {
    const m: Record<string, string> = {
      new: "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20",
      "like new": "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20",
      excellent: "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20",
      good: "text-blue-400 bg-blue-500/10 border border-blue-500/20",
      fair: "text-amber-400 bg-amber-500/10 border border-amber-500/20",
      poor: "text-red-400 bg-red-500/10 border border-red-500/20",
    };
    return m[c?.toLowerCase()] ?? "text-zinc-400 bg-zinc-850 border border-zinc-800";
  };

  if (checkingAuth || loading) {
    return (
      <div className="flex-grow flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-5">
          <div className="relative">
            <div className="h-16 w-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <BookOpen className="h-7 w-7 text-purple-400 animate-pulse" />
            </div>
          </div>
          <p className="text-sm font-semibold text-white animate-pulse">Loading Listings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex-grow w-full space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-850 pb-6">
        <div>
          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-2 text-xs font-semibold text-zinc-555 hover:text-white transition-colors mb-3 group"
          >
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to Dashboard
          </button>
          <h1 className="text-2xl font-black text-white tracking-tight">Manage Listed Books</h1>
          <p className="text-xs text-zinc-400 mt-1">Review, view, or remove books you have cataloged for sale.</p>
        </div>

        <Link
          href="/items/add"
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 px-5 py-3 text-xs font-bold text-white shadow-lg hover:opacity-95 transition-all"
        >
          <Plus className="h-4 w-4" />
          Add New Book
        </Link>
      </div>

      {/* Main Content */}
      {books.length > 0 ? (
        <div className="glass rounded-3xl border border-zinc-850 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-850 bg-zinc-950/40 text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                  <th className="p-5 font-bold">Book Cover & Title</th>
                  <th className="p-5 font-bold">Category</th>
                  <th className="p-5 font-bold">Condition</th>
                  <th className="p-5 font-bold">Price</th>
                  <th className="p-5 font-bold">Status</th>
                  <th className="p-5 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900">
                {books.map(b => (
                  <tr key={b._id} className="hover:bg-zinc-900/20 transition-colors group">
                    <td className="p-5 flex items-center gap-4">
                      {b.coverImage ? (
                        <div className="h-14 w-10 rounded overflow-hidden border border-zinc-800 bg-zinc-950 shrink-0">
                          <img src={b.coverImage} alt={b.title} className="h-full w-full object-cover" />
                        </div>
                      ) : (
                        <div className="h-14 w-10 rounded border border-zinc-800 bg-gradient-to-br from-purple-950/20 to-zinc-950 flex items-center justify-center shrink-0">
                          <BookOpen className="h-4 w-4 text-zinc-650" />
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-1">
                          {b.title}
                        </div>
                        <div className="text-xs text-zinc-500 mt-0.5">by {b.author}</div>
                      </div>
                    </td>
                    <td className="p-5 text-xs text-zinc-350">{b.category}</td>
                    <td className="p-5">
                      <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full border ${condBadge(b.condition)}`}>
                        {b.condition}
                      </span>
                    </td>
                    <td className="p-5 text-sm font-semibold text-emerald-400">৳ {b.price}</td>
                    <td className="p-5">
                      <span className={`text-[10px] font-bold ${b.status === "available" ? "text-emerald-400" : "text-zinc-500"}`}>
                        {b.status === "available" ? "● Available" : "✕ Sold"}
                      </span>
                    </td>
                    <td className="p-5 text-right">
                      <div className="flex justify-end gap-2.5">
                        <Link
                          href={`/books/${b._id}`}
                          className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
                          title="View Public Details"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/dashboard/books/${b._id}`}
                          className="p-2 rounded-lg bg-purple-950/10 border border-purple-900/30 text-purple-400 hover:text-purple-300 hover:border-purple-800/60 transition-colors"
                          title="Open Seller AI Workbench"
                        >
                          <BookOpen className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteBook(b._id)}
                          className="p-2 rounded-lg bg-red-950/10 border border-red-900/30 text-red-400 hover:text-red-300 hover:bg-red-950/20 transition-colors"
                          title="Delete Listing"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="glass p-16 rounded-3xl text-center max-w-lg mx-auto">
          <BookOpen className="h-10 w-10 text-zinc-650 mx-auto mb-4" />
          <h3 className="text-base font-bold text-white mb-1">No book listings found</h3>
          <p className="text-xs text-zinc-500 leading-relaxed mb-6">
            You haven't listed any books for sale on the marketplace yet. Let's list your first one!
          </p>
          <Link
            href="/items/add"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 px-5 py-3 text-xs font-bold text-white shadow-lg"
          >
            <Plus className="h-4 w-4" />
            List a Book
          </Link>
        </div>
      )}
    </div>
  );
}
