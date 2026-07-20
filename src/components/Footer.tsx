import Link from "next/link";
import { BookOpen } from "lucide-react";
import { LogoGithub, LogoLinkedin } from "@gravity-ui/icons";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-gradient-to-b from-black via-zinc-950 to-black">
      <div className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-purple-500 to-blue-500 shadow-lg shadow-violet-500/20">
                <BookOpen className="h-5 w-5 text-white" />
              </div>

              <div>
                <h2 className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-xl font-bold text-transparent">
                  BookPoint
                </h2>
                <p className="text-xs text-zinc-500">
                  Buy • Sell • Learn
                </p>
              </div>
            </div>

            <p className="text-sm leading-7 text-zinc-400">
              A peer-to-peer marketplace where students can buy, sell,
              and discover books while using AI-powered study tools
              to learn smarter.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>

            <div className="flex flex-col gap-3 text-sm">
              <Link
                href="/explore"
                className="text-zinc-400 transition hover:translate-x-1 hover:text-violet-400"
              >
                Browse Books
              </Link>

              <Link
                href="/pricing"
                className="text-zinc-400 transition hover:translate-x-1 hover:text-violet-400"
              >
                Pricing
              </Link>

              <Link
                href="/about"
                className="text-zinc-400 transition hover:translate-x-1 hover:text-violet-400"
              >
                About Us
              </Link>

              <Link
                href="/contact"
                className="text-zinc-400 transition hover:translate-x-1 hover:text-violet-400"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>

            <div className="flex flex-col gap-3 text-sm">
              <Link
                href="/about#privacy"
                className="text-zinc-400 transition hover:translate-x-1 hover:text-violet-400"
              >
                Privacy Policy
              </Link>

              <Link
                href="/about#terms"
                className="text-zinc-400 transition hover:translate-x-1 hover:text-violet-400"
              >
                Terms of Service
              </Link>

              <Link
                href="/contact"
                className="text-zinc-400 transition hover:translate-x-1 hover:text-violet-400"
              >
                Help Center
              </Link>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h3>

            <p className="mb-5 text-sm text-zinc-400">
              Follow us for updates and new features.
            </p>

            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com"
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-500/10 hover:text-white"
              >
                <LogoLinkedin className="h-5 w-5" />
              </a>

              <a
                href="https://github.com"
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-500/10 hover:text-white"
              >
                <LogoGithub className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-zinc-800" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-zinc-500 md:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-zinc-300">BookPoint</span>. All
            rights reserved.
          </p>

          <p className="text-center">
            Made with ❤️ for students who love books.
          </p>
        </div>
      </div>
    </footer>
  );
}