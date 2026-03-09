"use server";

import { LeadsService } from "@/services/leads.service";
import { ConversationsService } from "@/services/conversations.service";
import { MessagesService } from "@/services/messages.service";
import { cookies } from "next/headers";

export interface ChatFormState {
    error: string | null;
    success: boolean;
    conversationId: string | null;
}

export async function initiateChatSession(prevState: ChatFormState, formData: FormData): Promise<ChatFormState> {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const city = formData.get("city") as string;
    const country = formData.get("country") as string;
    const accountId = formData.get("accountId") as string;

    if (!email || !accountId) {
        return { error: "Email and Account ID are required", success: false, conversationId: null };
    }

    // 1. Create Lead
    const { data: lead, error: leadError } = await LeadsService.createLead({
        email,
        name,
        phone,
        city,
        country,
        account_id: accountId,
    });

    if (leadError || !lead) {
        return { error: `Failed to create lead: ${leadError}`, success: false, conversationId: null };
    }

    // 2. Create Conversation
    const { data: conversation, error: convError } = await ConversationsService.createConversation({
        account_id: accountId,
        lead_id: lead.id,
    });

    if (convError || !conversation) {
        return { error: `Failed to create conversation: ${convError}`, success: false, conversationId: null };
    }

    // 3. Store conversation ID in a secure cookie to remember the session
    const cookieStore = await cookies();
    cookieStore.set(`chat_session_${accountId}`, conversation.id, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: "/",
    });

    return {
        error: null,
        success: true,
        conversationId: conversation.id,
    };
}

export async function sendMessageAction(conversationId: string, content: string) {
    if (!content.trim()) return;

    // Save user message
    const { error } = await MessagesService.createMessage({
        conversation_id: conversationId,
        content,
        sender_type: "user",
    });

    if (error) {
        console.error("Failed to send message:", error);
        throw new Error(error);
    }

    // Note: Here you would typically trigger your AI Agent/Webhook to reply.
    // For now, we just insert the user message successfully.
    return { success: true };
}
