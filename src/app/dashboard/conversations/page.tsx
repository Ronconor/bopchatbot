import { getUserSession } from "@/utils/supabase/auth-helpers";
import { ConversationsService } from "@/services/conversations.service";
import { LeadsService } from "@/services/leads.service";
import { MessagesService } from "@/services/messages.service";
import { ConversationsClientView } from "@/components/conversations/ConversationsClientView";
import { redirect } from "next/navigation";

export default async function ConversationsPage() {
    const session = await getUserSession();
    if (!session) redirect("/auth/login");

    const accountId = session.id;

    // 1. Fetch Conversations
    const { data: conversationsData } = await ConversationsService.getConversationsByAccount(accountId);
    const conversations = conversationsData || [];

    // 2. Fetch Leads
    const { data: leadsData } = await LeadsService.getLeadsByAccount(accountId);
    const leads = leadsData || [];

    // 3. Fetch Messages for all those conversations
    // In a real prod environment with 100k messages we'd paginate inside the client view.
    // For MVP, we bulk fetch messages for the active conversations limited by a reasonable timeframe,
    // or do a simple Promise.all (acceptable for small volume).

    const messagesPromises = conversations.map(c => MessagesService.getMessagesByConversation(c.id));
    const messagesResponses = await Promise.all(messagesPromises);
    const allMessages = messagesResponses.flatMap(res => res.data || []);

    return (
        <div className="flex flex-col gap-8 h-full">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight">Inbox</h1>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                    Review all the communication threads managed by the AI assistant.
                </p>
            </div>

            <ConversationsClientView
                conversations={conversations}
                leads={leads}
                allMessages={allMessages}
            />
        </div>
    );
}
