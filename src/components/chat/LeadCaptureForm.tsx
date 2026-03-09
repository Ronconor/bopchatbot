"use client";

import { useActionState, useEffect } from "react";
import { initiateChatSession, type ChatFormState } from "@/app/chat/actions";

const initialState: ChatFormState = {
    error: null,
    success: false,
    conversationId: null,
};

export function LeadCaptureForm({
    accountId,
    onSuccess,
}: {
    accountId: string;
    onSuccess: (conversationId: string) => void;
}) {
    const [state, formAction, isPending] = useActionState(initiateChatSession, initialState);

    useEffect(() => {
        if (state.success && state.conversationId) {
            onSuccess(state.conversationId);
        }
    }, [state, onSuccess]);

    return (
        <div className="flex w-full flex-col items-center justify-center p-4">
            <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
                <div className="mb-6 text-center">
                    <h2 className="text-xl font-bold tracking-tight">Let's Talk!</h2>
                    <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                        Please provide your details so we can assist you better.
                    </p>
                </div>

                <form action={formAction} className="flex flex-col gap-4">
                    <input type="hidden" name="accountId" value={accountId} />

                    {state.error && (
                        <div className="rounded-md bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-900">
                            {state.error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-1.5 border-b md:border-b-0">
                            <label htmlFor="name" className="text-xs font-semibold uppercase text-zinc-500">Name *</label>
                            <input
                                id="name"
                                name="name"
                                required
                                className="h-10 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-300 dark:focus:ring-zinc-300"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="email" className="text-xs font-semibold uppercase text-zinc-500">Email *</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="h-10 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-300 dark:focus:ring-zinc-300"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="phone" className="text-xs font-semibold uppercase text-zinc-500">Phone</label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            className="h-10 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-300 dark:focus:ring-zinc-300"
                            placeholder="+1 234 567 8900"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="city" className="text-xs font-semibold uppercase text-zinc-500">City</label>
                            <input
                                id="city"
                                name="city"
                                className="h-10 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-300 dark:focus:ring-zinc-300"
                                placeholder="New York"
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="country" className="text-xs font-semibold uppercase text-zinc-500">Country</label>
                            <input
                                id="country"
                                name="country"
                                className="h-10 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-300 dark:focus:ring-zinc-300"
                                placeholder="USA"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isPending}
                        className="mt-4 flex h-10 w-full items-center justify-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 disabled:pointer-events-none disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90"
                    >
                        {isPending ? "Starting chat..." : "Start Chatting"}
                    </button>
                </form>
            </div>
        </div>
    );
}
