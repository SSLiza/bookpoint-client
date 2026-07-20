"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, BookOpen, ChevronRight, Award, SlidersHorizontal, ArrowUpDown, ChevronLeft } from "lucide-react";
import { bookService } from "../../services/api";
import { Book } from "../../types";

export default function ExplorePage() {
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter & Search states
  const [search, setSearch] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");
  const [filterCondition, setFilterCondition] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortOption, setSortOption] = useState("default");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Show/Hide advanced filter panel on mobile
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const loadBooks = async () => {
      try {
        const list = await bookService.getAll();
        setBooks(list);
      } catch (err) {
        console.error("Failed to load marketplace books:", err);
      } finally {
        setLoading(false);
      }
    };
    loadBooks();
  }, []);

  const genres = [
    "All",
    "Fiction",
    "Non-Fiction",
    "Science Fiction & Fantasy",
    "Mystery & Thriller",
    "Biography & Memoir",
    "Self-Help & Psychology",
    "History",
    "Business & Finance",
    "Academic & Textbooks",
    "Children & Young Adult"
  ];

  const conditions = ["All", "New", "Like New", "Very Good", "Good", "Acceptable"];

  // Filter & Sort Logic
  const filteredAndSortedBooks = React.useMemo(() => {
    let result = [...books];

    // 1. Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(item => 
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q))
      );
    }

    // 2. Genre (Category) filter
    if (filterGenre !== "All") {
      result = result.filter(item => item.category === filterGenre);
    }

    // 3. Condition filter (Extra field 1)
    if (filterCondition !== "All") {
      result = result.filter(item => item.condition?.toLowerCase() === filterCondition.toLowerCase());
    }

    // 4. Price range filter (Extra field 2)
    if (minPrice) {
      result = result.filter(item => item.price >= Number(minPrice));
    }
    if (maxPrice) {
      result = result.filter(item => item.price <= Number(maxPrice));
    }

    // 5. Sorting
    if (sortOption === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === "title-asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOption === "rating-high") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return result;
  }, [books, search, filterGenre, filterCondition, minPrice, maxPrice, sortOption]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, filterGenre, filterCondition, minPrice, maxPrice, sortOption]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredAndSortedBooks.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredAndSortedBooks.slice(indexOfFirstItem, indexOfLastItem);

  const handleCardClick = (id: string) => {
    router.push(`/books/${id}`);
  };

  // Pulse skeleton card components
  const renderSkeletons = () => {
    return (
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="flex h-[450px] flex-col overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950/40 p-5 space-y-5 animate-pulse">
            <div className="h-40 w-full rounded-2xl bg-zinc-900" />
            <div className="space-y-3 flex-grow">
              <div className="h-5 bg-zinc-900 rounded w-5/6" />
              <div className="h-4 bg-zinc-900 rounded w-1/2" />
              <div className="h-4 bg-zinc-900 rounded w-1/3 mt-2" />
              <div className="h-12 bg-zinc-900 rounded w-full mt-4" />
            </div>
            <div className="h-10 bg-zinc-900 rounded w-full mt-auto" />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 flex-grow w-full space-y-10">
      {/* Intro */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight">
          Explore Bookstore{" "}
          <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            Catalog Listings
          </span>
        </h1>
        <p className="mt-4 text-sm text-zinc-400">
          Discover second-hand textbooks, novels, and memoirs listed directly by fellow readers.
        </p>
      </div>

      {/* Control Panel */}
      <div className="glass p-6 rounded-3xl border border-zinc-850 space-y-6">
        
        {/* Search, Sorting & Toggle Filters */}
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search bar */}
          <div className="relative w-full lg:w-96 shrink-0">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-4.5 w-4.5 text-zinc-550" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-zinc-900/60 border border-zinc-800 rounded-xl focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-xs text-white outline-none placeholder:text-zinc-605"
              placeholder="Search title, author, description..."
            />
          </div>

          {/* Controls */}
          <div className="flex w-full lg:w-auto items-center justify-between lg:justify-end gap-3 self-stretch lg:self-center">
            {/* Toggle Filters Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${
                showFilters 
                  ? "bg-purple-500/10 border-purple-500 text-purple-400" 
                  : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            {/* Sorting Dropdown */}
            <div className="relative flex items-center gap-2">
              <ArrowUpDown className="h-4 w-4 text-zinc-500" />
              <select
                value={sortOption}
                onChange={e => setSortOption(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-350 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
              >
                <option value="default">Default Sort</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="title-asc">Title: A-Z</option>
                <option value="rating-high">Rating: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Expandable Filter Shelf */}
        {(showFilters || filterGenre !== "All" || filterCondition !== "All" || minPrice || maxPrice) && (
          <div className="border-t border-zinc-900 pt-5 grid grid-cols-1 md:grid-cols-4 gap-6 animate-fade-in">
            {/* Category Select */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Book Genre</label>
              <select
                value={filterGenre}
                onChange={e => setFilterGenre(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-350 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                {genres.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            {/* Condition Select (Filter Field 1) */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Book Condition</label>
              <select
                value={filterCondition}
                onChange={e => setFilterCondition(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-350 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                {conditions.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Price inputs (Filter Field 2) */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Price Range (BDT)</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={minPrice}
                  onChange={e => setMinPrice(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                  placeholder="Min ৳"
                />
                <span className="text-zinc-650 text-xs">to</span>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={e => setMaxPrice(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                  placeholder="Max ৳"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Grid View */}
      {loading ? (
        renderSkeletons()
      ) : currentItems.length > 0 ? (
        <div className="space-y-12">
          {/* Card Grid - 4 Columns on large desktops */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {currentItems.map((item) => (
              <div
                key={item._id}
                onClick={() => handleCardClick(item._id)}
                className="group flex h-[450px] cursor-pointer flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/10"
              >
                {/* Cover image container */}
                <div className="relative h-40 overflow-hidden shrink-0 border-b border-zinc-900 bg-zinc-950 flex items-center justify-center">
                  {item.coverImage ? (
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <BookOpen className="h-12 w-12 text-zinc-700/50" />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {item.category && (
                    <span className="absolute left-3 top-3 rounded-full bg-purple-650 px-2.5 py-1 text-[9px] font-black uppercase text-white tracking-wider border border-purple-550/20 shadow-md">
                      {item.category}
                    </span>
                  )}

                  {item.condition && (
                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-blue-600/90 px-2.5 py-1 text-[9px] font-black uppercase text-white tracking-wider border border-blue-500/20 shadow-md">
                      <Award className="h-2.5 w-2.5" />
                      {item.condition}
                    </span>
                  )}

                  <div className="absolute bottom-3 right-3 rounded-xl bg-black/70 px-4 py-1.5 backdrop-blur border border-zinc-850">
                    <span className="text-lg font-black text-emerald-400">
                      ৳ {item.price}
                    </span>
                  </div>
                </div>

                {/* Content area */}
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-base font-bold leading-snug text-white transition group-hover:text-purple-400 line-clamp-2">
                    {item.title}
                  </h2>

                  <p className="mt-1 text-xs text-zinc-400 font-medium">
                    by {item.author}
                  </p>

                  <div className="mt-2.5 flex items-center gap-1.5">
                    <div className="flex text-yellow-500 text-xs">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <span className="text-[10px] text-zinc-500 font-bold">
                      {item.rating || 5.0} ({item.reviewCount || 2} Reviews)
                    </span>
                  </div>

                  <p className="mt-4 text-xs text-zinc-450 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-zinc-850">
                    <div className="mb-3.5 flex items-center justify-between">
                      <div>
                        <p className="text-[8px] uppercase tracking-widest text-zinc-550 font-black">Seller</p>
                        <p className="text-xs font-bold text-zinc-350 line-clamp-1">{item.sellerName || "Reader"}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase border ${
                        item.status === "available" 
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                          : "bg-zinc-800/40 border-zinc-800 text-zinc-500"
                      }`}>
                        {item.status}
                      </span>
                    </div>

                    <button className="flex w-full items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-2.5 text-xs font-bold text-white transition duration-300 hover:scale-[1.01]">
                      View Details
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`h-9 w-9 rounded-xl text-xs font-bold transition-all ${
                    currentPage === i + 1
                      ? "bg-gradient-to-br from-purple-500 to-blue-600 text-white shadow-md shadow-purple-500/15"
                      : "bg-zinc-900 border border-zinc-800 text-zinc-450 hover:text-white"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="glass p-16 rounded-3xl text-center max-w-lg mx-auto border border-zinc-850">
          <BookOpen className="h-10 w-10 text-zinc-650 mx-auto mb-4" />
          <h3 className="text-base font-bold text-white mb-1">No matches found</h3>
          <p className="text-xs text-zinc-500 leading-relaxed">
            No book listings matched your filters. Try clearing some selections or revising your search term.
          </p>
        </div>
      )}
    </div>
  );
}
