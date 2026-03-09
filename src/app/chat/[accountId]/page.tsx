import { cookies } from "next/headers";
import { AccountsService } from "@/services/accounts.service";
import { InteractiveLeadCapture } from "@/components/chat/InteractiveLeadCapture";

export default async function ChatPublicPage({
    params,
}: {
    params: Promise<{ accountId: string }>;
}) {
    const accountId = (await params).accountId;
    const { data: account, error } = await AccountsService.getAccountById(accountId);

    if (error || !account) {
        return (
            <div className="flex min-h-screen items-center justify-center p-4">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">Account not found</h1>
                    <p className="mt-2 text-zinc-500">The chat you are looking for does not exist.</p>
                </div>
            </div>
        );
    }

    // Check for existing session cookie for this specific account
    const cookieStore = await cookies();
    const sessionCookieName = `chat_session_${accountId}`;
    const sessionData = cookieStore.get(sessionCookieName)?.value;

    let initialLeadId = undefined;
    let initialConversationId = undefined;

    if (sessionData) {
        try {
            const parsed = JSON.parse(sessionData);
            initialLeadId = parsed.leadId;
            initialConversationId = parsed.conversationId;
        } catch (e) {
            console.error("Failed to parse chat session cookie", e);
        }
    }

    return (
        <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-zinc-950">
            <header className="flex h-16 items-center border-b border-zinc-200 bg-white px-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white shadow-inner">
                        {account.name?.charAt(0).toUpperCase() || "A"}
                    </div>
                    <h1 className="font-semibold">{account.name}</h1>
                </div>
            </header>

            <main className="flex-1 overflow-hidden p-0 sm:p-6">
                <InteractiveLeadCapture
                    accountId={accountId}
                    existingConversationId={initialConversationId}
                />
            </main>
        </div>
    );
}
