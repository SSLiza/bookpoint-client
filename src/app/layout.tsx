import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import QueryProvider from "../providers/QueryProvider";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Toaster } from "react-hot-toast";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "BookPoint - AI-Powered Peer-to-Peer Bookstore & Literary Hub",
  description: "Browse, sell, and buy pre-owned books. Generate AI-powered pricing analysis, study guides, SEO tags, promotional posts, and chat with AI literary experts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="en" 
      className={`${outfit.variable} ${plusJakartaSans.variable} h-full scroll-smooth antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#030303] text-zinc-100 font-sans">
        <QueryProvider>
          <Navbar />
          <main className="flex-grow flex flex-col">
            {children}
          </main>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#09090b",
                color: "#fafafa",
                border: "1px solid #27272a",
              },
            }}
          />
        </QueryProvider>
      </body>
    </html>
  );
}
