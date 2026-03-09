"use client";

import { useState } from "react";
import { LeadCaptureForm } from "@/components/chat/LeadCaptureForm";
import { ChatInterface } from "@/components/chat/ChatInterface";
import { type Message } from "@/services/messages.service";

export function InteractiveLeadCapture({
    accountId,
    existingConversationId,
    initialMessages = [],
}: {
    accountId: string;
    existingConversationId?: string;
    initialMessages?: Message[];
}) {
    const [activeSessionId, setActiveSessionId] = useState<string | null>(
        existingConversationId || null
    );

    if (activeSessionId) {
        return (
            <div className="w-full h-full pb-8 flex justify-center items-start">
                <ChatInterface
                    conversationId={activeSessionId}
                    initialMessages={initialMessages}
                />
            </div>
        );
    }

    return (
        <div className="w-full flex-1 flex justify-center py-10">
            <LeadCaptureForm
                accountId={accountId}
                onSuccess={(convId) => setActiveSessionId(convId)}
            />
        </div>
    );
}
