import { getUserSession } from "@/utils/supabase/auth-helpers";
import { LeadsService } from "@/services/leads.service";
import { redirect } from "next/navigation";

export default async function LeadsPage() {
    const session = await getUserSession();
    if (!session) redirect("/auth/login");

    const accountId = session.id;
    const { data: leads, error } = await LeadsService.getLeadsByAccount(accountId);

    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight">Leads Registry</h1>
                    <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                        A list of all users who have interacted with your chat widget.
                    </p>
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                {error ? (
                    <div className="p-6 text-red-500">Error loading leads: {error}</div>
                ) : !leads || leads.length === 0 ? (
                    <div className="flex h-48 flex-col items-center justify-center text-center p-6 bg-zinc-50 dark:bg-zinc-900/10">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400 mb-2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">No leads found</p>
                        <p className="text-sm text-zinc-500 mt-1">Share your public link to start capturing leads.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-zinc-50 text-xs uppercase text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400 font-semibold border-b border-zinc-200 dark:border-zinc-800">
                                <tr>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Contact</th>
                                    <th className="px-6 py-4">Location</th>
                                    <th className="px-6 py-4">Captured At</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                                {leads.map((lead) => (
                                    <tr key={lead.id} className="transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                                        <td className="px-6 py-4 font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-bold text-zinc-600 dark:text-zinc-400">
                                                {lead.name?.charAt(0).toUpperCase() || "A"}
                                            </div>
                                            {lead.name || "Anonymous User"}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-zinc-900 dark:text-zinc-100">{lead.email}</span>
                                                <span className="text-xs text-zinc-500">{lead.phone || "No phone"}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-zinc-500">
                                                {[lead.city, lead.country].filter(Boolean).join(", ") || "Unknown"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-zinc-500">
                                            {new Date(lead.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
