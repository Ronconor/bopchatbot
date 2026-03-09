import Link from "next/link";
import { getUserSession } from "@/utils/supabase/auth-helpers";

export default async function Home() {
  const session = await getUserSession();
  const targetUrl = session ? "/dashboard" : "/auth/login";
  const ctaText = session ? "Go to Dashboard" : "Get Started Now";

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans selection:bg-indigo-500/30">
      {/* Decorative Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-indigo-500/20 blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50 dark:opacity-20 animate-pulse" style={{ animationDuration: "8s" }}></div>
        <div className="absolute top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-fuchsia-500/20 blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50 dark:opacity-20 animate-pulse" style={{ animationDuration: "12s" }}></div>
      </div>

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <div className="flex z-10 items-center justify-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-600 shadow-lg shadow-indigo-500/20">
            <span className="text-white font-bold text-sm tracking-tighter">B</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Bopchatbot</span>
        </div>
        <div className="flex items-center gap-4">
          {!session && (
            <Link href="/auth/login" className="text-sm font-semibold leading-6 text-zinc-900 hover:text-indigo-600 dark:text-zinc-300 dark:hover:text-indigo-400 transition-colors">
              Log in
            </Link>
          )}
          <Link
            href={targetUrl}
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-all hover:scale-105"
          >
            {ctaText}
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32 pb-24 sm:pt-40 lg:px-8 max-w-5xl mx-auto">
        <div className="mb-8 inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-50/50 px-3 py-1 text-sm font-medium text-indigo-600 backdrop-blur-md dark:border-indigo-500/20 dark:bg-indigo-900/10 dark:text-indigo-400">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 mr-2 animate-ping"></span>
          AI-Powered CRM & Support
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-7xl bg-clip-text">
          Close more leads with <br className="hidden sm:block" /> intelligent automation.
        </h1>
        <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Deploy smart conversational agents trained on your specific business knowledge. Capture leads automatically, sync them to your CRM, and schedule appointments 24/7 without lifting a finger.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href={targetUrl}
            className="rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all hover:scale-105 hover:-translate-y-1"
          >
            {ctaText}
          </Link>
          <a href="#features" className="text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1 group transition-colors">
            See how it works <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </main>

      {/* Decorative Mockup */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 mt-10">
        <div className="rounded-2xl bg-zinc-900/5 p-2 ring-1 ring-inset ring-zinc-900/10 dark:bg-white/5 dark:ring-white/10 lg:-m-4 lg:rounded-3xl lg:p-4 backdrop-blur-sm">
          <div className="rounded-xl ring-1 ring-zinc-200 dark:ring-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-400"></div>
                <div className="h-3 w-3 rounded-full bg-amber-400"></div>
                <div className="h-3 w-3 rounded-full bg-green-400"></div>
              </div>
              <div className="ml-4 flex-1 text-center text-xs font-medium text-zinc-400">bopchatbot.ai/dashboard</div>
            </div>
            <div className="aspect-[16/9] w-full bg-[radial-gradient(circle_at_center,theme(colors.zinc.100)_1px,transparent_1px)] dark:bg-[radial-gradient(circle_at_center,theme(colors.zinc.800)_1px,transparent_1px)] bg-[size:24px_24px] flex items-center justify-center text-zinc-400 dark:text-zinc-600 p-8 sm:p-20 relative">

              {/* Mock Chat bubbles floating in background */}
              <div className="absolute left-10 top-10 max-w-xs rounded-2xl rounded-tl-sm bg-white p-4 shadow-xl ring-1 ring-zinc-900/5 dark:bg-zinc-900 dark:ring-white/10 transform rotate-[-2deg] opacity-80 blur-[1px]">
                <div className="h-2 w-24 rounded bg-zinc-200 dark:bg-zinc-700 mb-2"></div>
                <div className="h-2 w-full rounded bg-zinc-200 dark:bg-zinc-700"></div>
              </div>

              <div className="absolute right-10 bottom-20 max-w-xs rounded-2xl rounded-tr-sm bg-indigo-500 p-4 shadow-xl ring-1 ring-zinc-900/5 transform rotate-[3deg] opacity-90">
                <div className="h-2 w-24 rounded bg-indigo-300 md-2 mb-2"></div>
                <div className="h-2 w-full rounded bg-indigo-400"></div>
              </div>

              <div className="text-center z-10 bg-white/80 dark:bg-zinc-950/80 p-6 rounded-2xl backdrop-blur-md shadow-2xl border border-zinc-200 dark:border-zinc-800">
                <div className="inline-block p-3 rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" /><path d="M15 14c1.5 0 2.5-1 4-1M15 10c1.5 0 2.5-1 4-1M9 14h.01M9 10h.01" /></svg>
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-1">Your AI Copilot is Ready.</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Seamless integration across all your data.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer spacer */}
      <div className="h-32"></div>
    </div>
  );
}
