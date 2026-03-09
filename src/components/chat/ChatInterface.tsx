"use client";

import { useState, useRef, useEffect } from "react";
import { sendMessageAction } from "@/app/chat/actions";
import { type Message } from "@/services/messages.service";

export function ChatInterface({
    conversationId,
    initialMessages = [],
}: {
    conversationId: string;
    initialMessages?: Message[];
}) {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [inputValue, setInputValue] = useState("");
    const [isSending, setIsSending] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim() || isSending) return;

        const newMsg: Message = {
            id: crypto.randomUUID(),
            conversation_id: conversationId,
            content: inputValue,
            sender_type: "user",
            created_at: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, newMsg]);
        setInputValue("");
        setIsSending(true);

        try {
            await sendMessageAction(conversationId, newMsg.content);
            // In a real app, after sending, we could trigger a Supabase Realtime subscription 
            // or poll for the Bot's response. For now, simulate a bot reply.
            setTimeout(() => {
                setMessages((prev) => [
                    ...prev,
                    {
                        id: crypto.randomUUID(),
                        conversation_id: conversationId,
                        content: "We have received your message. An agent will be with you shortly.",
                        sender_type: "bot",
                        created_at: new Date().toISOString(),
                    },
                ]);
            }, 1000);
        } catch (error) {
            console.error(error);
            // Handle error visually if necessary
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="flex h-full max-h-[800px] w-full max-w-2xl flex-col rounded-2xl border border-zinc-200 bg-white shadow-lg mx-auto overflow-hidden dark:border-zinc-800 dark:bg-zinc-950">
            {/* Chat Header */}
            <div className="flex h-16 items-center border-b border-zinc-200 bg-zinc-50 px-6 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900">
                        B
                    </div>
                    <div>
                        <h3 className="font-semibold leading-none">Bopchatbot Assistant</h3>
                        <span className="text-xs text-green-600 dark:text-green-400">Online</span>
                    </div>
                </div>
            </div>

            {/* Message List */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-zinc-50/50 dark:bg-zinc-950/50">
                {messages.length === 0 && (
                    <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                        No messages yet. Say hello!
                    </div>
                )}

                {messages.map((msg) => {
                    const isUser = msg.sender_type === "user";
                    return (
                        <div
                            key={msg.id}
                            className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}
                        >
                            <div
                                className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm ${isUser
                                        ? "bg-zinc-900 text-zinc-50 rounded-br-none dark:bg-zinc-50 dark:text-zinc-900"
                                        : "bg-white border border-zinc-200 text-zinc-900 rounded-bl-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
                                    }`}
                            >
                                {msg.content}
                            </div>
                        </div>
                    );
                })}
                <div ref={bottomRef} />
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-white border-t border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950">
                <form onSubmit={handleSend} className="flex flex-row items-center gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        disabled={isSending}
                        placeholder="Type your message..."
                        className="h-12 flex-1 rounded-full border border-zinc-200 bg-zinc-50 px-5 text-sm transition-colors focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:focus:border-zinc-300 dark:focus:ring-zinc-300 disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={!inputValue.trim() || isSending}
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-zinc-50 shadow-sm transition-transform hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="m22 2-7 20-4-9-9-4Z" />
                            <path d="M22 2 11 13" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
}
