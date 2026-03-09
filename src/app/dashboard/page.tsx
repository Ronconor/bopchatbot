import { getUserSession } from "@/utils/supabase/auth-helpers";
import { LeadsService } from "@/services/leads.service";
import { ConversationsService } from "@/services/conversations.service";
import { AppointmentsService } from "@/services/appointments.service";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardHome() {
    const session = await getUserSession();
    if (!session) redirect("/auth/login");

    const accountId = session.id;

    // Fetch parallel metrics
    const [leadsRes, conversationsRes, appointmentsRes] = await Promise.all([
        LeadsService.getLeadsByAccount(accountId),
        ConversationsService.getConversationsByAccount(accountId),
        AppointmentsService.getAppointmentsByAccount(accountId),
    ]);

    const leadsCount = leadsRes.data?.length || 0;
    const convCount = conversationsRes.data?.length || 0;
    const appsCount = appointmentsRes.data?.filter(a => a.status === 'scheduled').length || 0;

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight">Overview</h1>
                <p className="mt-2 text-zinc-500 dark:text-zinc-400">
                    Here is what is happening with your account today.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {/* KPI Cards */}
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Total Leads</h3>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{leadsCount}</p>
                    <div className="mt-4">
                        <Link href="/dashboard/leads" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
                            View all leads &rarr;
                        </Link>
                    </div>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Active Conversations</h3>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{convCount}</p>
                    <div className="mt-4">
                        <Link href="/dashboard/conversations" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
                            View inbox &rarr;
                        </Link>
                    </div>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Upcoming Appointments</h3>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{appsCount}</p>
                    <div className="mt-4">
                        <Link href="/dashboard/appointments" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
                            Manage calendar &rarr;
                        </Link>
                    </div>
                </div>
            </div>

            {/* Quick Access Area */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
                    <h3 className="text-lg font-bold mb-2">Public Chat Link</h3>
                    <p className="text-sm text-zinc-500 mb-4">Share this link with your customers so they can interact with the AI assistant.</p>
                    <div className="flex gap-2 items-center">
                        <code className="flex-1 rounded-md bg-white border border-zinc-200 px-3 py-2 text-sm text-indigo-600 dark:bg-zinc-950 dark:border-zinc-800 break-all select-all">
                            http://localhost:3000/chat/{accountId}
                        </code>
                        <Link href={`/chat/${accountId}`} target="_blank" className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900">
                            Open
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
