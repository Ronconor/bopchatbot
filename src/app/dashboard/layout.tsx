import Link from "next/link";
import { ReactNode } from "react";

export default function DashboardLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="flex h-screen w-full bg-zinc-50 dark:bg-zinc-900">
            {/* Sidebar Navigation */}
            <aside className="hidden w-64 flex-col border-r border-zinc-200 bg-white md:flex dark:border-zinc-800 dark:bg-zinc-950">
                <div className="flex h-14 items-center border-b border-zinc-200 px-4 dark:border-zinc-800">
                    <span className="text-lg font-bold">Bopchatbot</span>
                </div>
                <nav className="flex-1 space-y-1 p-4 overflow-y-auto overflow-x-hidden">
                    <Link href="/dashboard" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
                        Overview
                    </Link>
                    <div className="pt-4 pb-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                        CRM
                    </div>
                    <Link href="/dashboard/accounts" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
                        Accounts
                    </Link>
                    <Link href="/dashboard/leads" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
                        Leads
                    </Link>
                    <div className="pt-4 pb-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                        Communication
                    </div>
                    <Link href="/dashboard/conversations" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
                        Conversations
                    </Link>
                    <Link href="/dashboard/messages" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
                        Messages
                    </Link>
                    <Link href="/dashboard/appointments" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
                        Appointments
                    </Link>
                    <div className="pt-4 pb-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                        AI Knowledge
                    </div>
                    <Link href="/dashboard/knowledge-sources" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
                        Knowledge Sources
                    </Link>
                </nav>
                <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
                    <form action="/auth/signout" method="post">
                        <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50">
                            Sign out
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex flex-1 flex-col overflow-hidden">
                <header className="flex h-14 items-center justify-between border-b border-zinc-200 bg-white px-4 md:px-6 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="flex items-center gap-4 md:hidden">
                        <span className="text-lg font-bold">Bopchatbot</span>
                    </div>
                    <div className="ml-auto flex items-center gap-4">
                        {/* Header utilities (Notifications, Profile) could go here */}
                        <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-800"></div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
