"use client";

import { useState } from "react";
import type { Conversation } from "@/services/conversations.service";
import type { Lead } from "@/services/leads.service";
import type { Message } from "@/services/messages.service";

interface ConversationsClientViewProps {
    conversations: Conversation[];
    leads: Lead[];
    allMessages: Message[];
}

export function ConversationsClientView({ conversations, leads, allMessages }: ConversationsClientViewProps) {
    const [selectedConvId, setSelectedConvId] = useState<string | null>(null);

    const selectedConversation = conversations.find(c => c.id === selectedConvId);
    const selectedLead = selectedConversation
        ? leads.find(l => l.id === selectedConversation.lead_id)
        : null;

    const selectedMessages = selectedConvId
        ? allMessages.filter(m => m.conversation_id === selectedConvId).sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
        : [];

    return (
        <div className="flex h-[600px] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">

            {/* Master View (List) */}
            <div className="w-1/3 flex-shrink-0 border-r border-zinc-200 dark:border-zinc-800 flex flex-col">
                <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
                    <h2 className="font-semibold">Inbox</h2>
                    <p className="text-xs text-zinc-500">{conversations.length} Active Threads</p>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {conversations.length === 0 ? (
                        <div className="p-6 text-center text-sm text-zinc-500">No conversations yet.</div>
                    ) : (
                        conversations.map(conv => {
                            const lead = leads.find(l => l.id === conv.lead_id);
                            const convMsgs = allMessages.filter(m => m.conversation_id === conv.id);
                            const lastMsg = convMsgs.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];
                            const isSelected = selectedConvId === conv.id;

                            return (
                                <button
                                    key={conv.id}
                                    onClick={() => setSelectedConvId(conv.id)}
                                    className={`w-full text-left p-4 border-b border-zinc-100 dark:border-zinc-800/50 transition-colors ${isSelected ? "bg-indigo-50 dark:bg-indigo-500/10" : "hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <span className={`font-medium text-sm truncate pr-2 ${isSelected ? "text-indigo-600 dark:text-indigo-400" : ""}`}>
                                            {lead?.name || "Anonymous Lead"}
                                        </span>
                                        <span className="text-xs text-zinc-400 flex-shrink-0">
                                            {new Date(conv.updated_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="text-xs text-zinc-500 line-clamp-2">
                                        {lastMsg?.content || "No messages"}
                                    </p>
                                </button>
                            )
                        })
                    )}
                </div>
            </div>

            {/* Detail View (Chat History) */}
            <div className="flex-1 flex flex-col bg-zinc-50 dark:bg-zinc-950/50">
                {selectedConvId ? (
                    <>
                        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex justify-between items-center shadow-sm z-10">
                            <div>
                                <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">{selectedLead?.name || "Anonymous"}</h2>
                                <a href={`mailto:${selectedLead?.email}`} className="text-xs text-indigo-500 hover:underline">{selectedLead?.email}</a>
                            </div>
                            <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 uppercase tracking-wider font-semibold">
                                {selectedConversation?.status}
                            </span>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {selectedMessages.map(msg => {
                                const isBot = msg.sender_type === "bot";
                                return (
                                    <div key={msg.id} className={`flex ${!isBot ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${!isBot
                                                ? "bg-indigo-600 text-white rounded-br-sm shadow-sm"
                                                : "bg-white border border-zinc-200 text-zinc-800 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-200 rounded-bl-sm shadow-sm"
                                            }`}>
                                            {msg.content}
                                            <div className={`text-[10px] mt-1 text-right ${!isBot ? 'text-indigo-200' : 'text-zinc-400'}`}>
                                                {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                        <div className="p-4 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
                            <p className="text-xs text-zinc-500 text-center">Reply functionality for Admins coming in Phase 2.</p>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-zinc-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4 opacity-50"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
                        <p>Select a conversation to view the thread</p>
                    </div>
                )}
            </div>

        </div>
    );
}
