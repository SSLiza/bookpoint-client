"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { bookService, authService } from "../../../services/api";
import { Sparkles, ArrowLeft, ArrowRight, Check } from "lucide-react";
import toast from "react-hot-toast";

const bookSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  author: z.string().min(2, "Author name must be at least 2 characters"),
  genre: z.string().min(2, "Please select or type a genre"),
  condition: z.enum(["New", "Like New", "Very Good", "Good", "Acceptable"]),
  price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
    message: "Price must be a valid non-negative number"
  }),
  description: z.string().min(10, "Listing description must be at least 10 characters"),
  imageUrl: z.string().url("Must be a valid image URL").optional().or(z.literal(""))
});

type BookFormValues = z.infer<typeof bookSchema>;

const genres = [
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

export default function NewBookPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  useEffect(() => {
    const checkAuth = async () => {
      const authed = await authService.isAuthenticated();
      if (!authed) {
        router.push("/login");
      }
    };
    checkAuth();
  }, [router]);

  const { register, handleSubmit, formState: { errors }, trigger } = useForm<BookFormValues>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      condition: "Good",
      price: "",
      imageUrl: ""
    }
  });

  const nextStep = async () => {
    let fieldsToValidate: Array<keyof BookFormValues> = [];
    if (step === 1) {
      fieldsToValidate = ["title", "author", "genre", "condition"];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setStep(step + 1);
    } else {
      toast.error("Please resolve any form errors before continuing");
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const onSubmit = async (data: BookFormValues) => {
    setLoading(true);
    try {
      // Map client field names to server field names
      const bookPayload = {
        title: data.title,
        author: data.author,
        category: data.genre,       // server uses 'category', form uses 'genre'
        condition: data.condition,
        price: Number(data.price),
        description: data.description,
        coverImage: data.imageUrl || undefined,  // server uses 'coverImage', form uses 'imageUrl'
        language: "English",         // server requires language field
        stock: 1
      };

      const created = await bookService.create(bookPayload as any);
      toast.success("Book listing created successfully!");
      router.push(`/dashboard/books/${created._id}?generate=true`);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to create book listing");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 flex-grow w-full">
      {/* Back link */}
      <button
        onClick={() => router.push("/dashboard")}
        className="flex items-center gap-2 text-xs font-semibold text-zinc-555 hover:text-white transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </button>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-2xl font-black text-white flex items-center gap-3">
          List a Book for Sale
        </h1>
        <p className="text-xs text-zinc-450 mt-1">Submit your book specifications and trigger AI valuations.</p>
      </div>

      {/* Wizard Progress Tracker */}
      <div className="flex items-center justify-between mb-12 relative max-w-xs mx-auto">
        {/* Progress Line */}
        <div className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 h-0.5 bg-zinc-800 -z-10">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-blue-600 transition-all duration-300"
            style={{ width: `${((step - 1) / 1) * 100}%` }}
          ></div>
        </div>

        {/* Node 1 */}
        <div className="flex flex-col items-center gap-2">
          <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border transition-all ${
            step >= 1 ? "bg-purple-500 border-purple-500 text-white" : "bg-zinc-950 border-zinc-800 text-zinc-500"
          }`}>
            {step > 1 ? <Check className="h-4 w-4" /> : "1"}
          </div>
          <span className="text-[10px] font-bold text-zinc-450 uppercase tracking-wider">Book Details</span>
        </div>

        {/* Node 2 */}
        <div className="flex flex-col items-center gap-2">
          <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border transition-all ${
            step >= 2 ? "bg-purple-500 border-purple-500 text-white" : "bg-zinc-950 border-zinc-800 text-zinc-500"
          }`}>
            "2"
          </div>
          <span className="text-[10px] font-bold text-zinc-450 uppercase tracking-wider">Price & Notes</span>
        </div>
      </div>

      {/* Form Card */}
      <div className="glass p-8 rounded-3xl border border-zinc-850">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* STEP 1: Basic Parameters */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-base font-bold text-white mb-2">Book Information</h2>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-zinc-400 font-semibold">Book Title *</label>
                <input
                  type="text"
                  {...register("title")}
                  className="rounded-lg bg-zinc-900 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm text-white p-3 outline-none"
                  placeholder="e.g. The Great Gatsby"
                />
                {errors.title && <span className="text-[10px] text-red-400 font-semibold">{errors.title.message}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-zinc-400 font-semibold">Author *</label>
                <input
                  type="text"
                  {...register("author")}
                  className="rounded-lg bg-zinc-900 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm text-white p-3 outline-none"
                  placeholder="e.g. F. Scott Fitzgerald"
                />
                {errors.author && <span className="text-[10px] text-red-400 font-semibold">{errors.author.message}</span>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-zinc-400 font-semibold">Genre *</label>
                  <select
                    {...register("genre")}
                    className="rounded-lg bg-zinc-900 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm text-white p-3 outline-none"
                  >
                    <option value="">Select genre</option>
                    {genres.map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                  {errors.genre && <span className="text-[10px] text-red-400 font-semibold">{errors.genre.message}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs text-zinc-400 font-semibold">Condition *</label>
                  <select
                    {...register("condition")}
                    className="rounded-lg bg-zinc-900 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm text-white p-3 outline-none"
                  >
                    <option value="New">New</option>
                    <option value="Like New">Like New</option>
                    <option value="Very Good">Very Good</option>
                    <option value="Good">Good</option>
                    <option value="Acceptable">Acceptable</option>
                  </select>
                  {errors.condition && <span className="text-[10px] text-red-400 font-semibold">{errors.condition.message}</span>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Description and Audience */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-base font-bold text-white mb-2">Price & Seller Notes</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-zinc-400 font-semibold">Resale Price (USD) *</label>
                  <input
                    type="text"
                    {...register("price")}
                    className="rounded-lg bg-zinc-900 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm text-white p-3 outline-none"
                    placeholder="e.g. 12.50"
                  />
                  {errors.price && <span className="text-[10px] text-red-400 font-semibold">{errors.price.message}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs text-zinc-400 font-semibold">Cover Image URL (Optional)</label>
                  <input
                    type="text"
                    {...register("imageUrl")}
                    className="rounded-lg bg-zinc-900 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm text-white p-3 outline-none"
                    placeholder="e.g. https://images.com/cover.jpg"
                  />
                  {errors.imageUrl && <span className="text-[10px] text-red-400 font-semibold">{errors.imageUrl.message}</span>}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs text-zinc-400 font-semibold">Seller Description / Condition Notes *</label>
                <textarea
                  rows={4}
                  {...register("description")}
                  className="rounded-lg bg-zinc-900 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-sm text-white p-3 outline-none resize-none"
                  placeholder="Explain page quality, highlighted sections, or pickup details..."
                />
                {errors.description && <span className="text-[10px] text-red-400 font-semibold">{errors.description.message}</span>}
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="flex justify-between items-center border-t border-zinc-900 pt-6 mt-8">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="px-5 py-2.5 rounded-lg border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white transition-colors font-semibold text-xs"
              >
                Previous Step
              </button>
            ) : (
              <div></div>
            )}

            {step < 2 ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex items-center gap-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                Next Step
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg disabled:opacity-50 transition-all hover:scale-[1.01]"
              >
                {loading ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    Listing Book...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    List & Run AI Boosters
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
