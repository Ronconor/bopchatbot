"use client";

import { useState } from "react";
import { type KnowledgeFormState, createKnowledgeSource } from "@/app/dashboard/knowledge-sources/actions";

export function CreateSourceModal({
    accountId,
    isOpen,
    onClose,
}: {
    accountId: string;
    isOpen: boolean;
    onClose: () => void;
}) {
    const [type, setType] = useState<"document" | "link" | "text">("document");
    const [isPending, setIsPending] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsPending(true);
        setErrorMsg(null);

        const formData = new FormData(e.currentTarget);
        formData.append("accountId", accountId);

        try {
            // Direct call to Server Action to handle FormData (including Files)
            const state: KnowledgeFormState = await createKnowledgeSource(
                { error: null, success: false },
                formData
            );

            if (state.error) {
                setErrorMsg(state.error);
            } else if (state.success) {
                onClose();
            }
        } catch (err: any) {
            setErrorMsg("An unexpected error occurred.");
        } finally {
            setIsPending(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Add Knowledge Source</h2>
                    <button
                        onClick={onClose}
                        className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                    </button>
                </div>

                {errorMsg && (
                    <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-900">
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium">Source Type</label>
                        <div className="grid grid-cols-3 gap-2">
                            {(["document", "link", "text"] as const).map((t) => (
                                <label
                                    key={t}
                                    className={`flex cursor-pointer items-center justify-center rounded-md border p-2 text-sm transition-colors ${type === t
                                            ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
                                            : "border-zinc-200 bg-transparent text-zinc-500 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="type"
                                        value={t}
                                        checked={type === t}
                                        onChange={() => setType(t)}
                                        className="sr-only"
                                    />
                                    <span className="capitalize">{t}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="title" className="text-sm font-medium">Internal Title</label>
                        <input
                            id="title"
                            name="title"
                            required
                            placeholder="e.g. Return Policy 2026"
                            className="h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-300 dark:focus:ring-zinc-300"
                        />
                    </div>

                    {type === "document" && (
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="file" className="text-sm font-medium">Upload PDF/Doc</label>
                            <input
                                id="file"
                                name="file"
                                type="file"
                                accept=".pdf,.doc,.docx,.txt"
                                required
                                className="w-full text-sm text-zinc-500 file:mr-4 file:rounded-md file:border-0 file:bg-zinc-900 file:px-4 file:py-2 file:text-sm file:font-medium file:text-zinc-50 hover:file:bg-zinc-900/90 dark:file:bg-zinc-50 dark:file:text-zinc-900"
                            />
                        </div>
                    )}

                    {type === "link" && (
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="url" className="text-sm font-medium">Public URL</label>
                            <input
                                id="url"
                                name="url"
                                type="url"
                                required
                                placeholder="https://example.com/docs"
                                className="h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-300 dark:focus:ring-zinc-300"
                            />
                        </div>
                    )}

                    {type === "text" && (
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="content" className="text-sm font-medium">Text Content</label>
                            <textarea
                                id="content"
                                name="content"
                                required
                                rows={5}
                                placeholder="Paste the raw text here..."
                                className="w-full rounded-md border border-zinc-200 bg-transparent p-3 text-sm placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-800 dark:focus:border-zinc-300 dark:focus:ring-zinc-300"
                            />
                        </div>
                    )}

                    <div className="mt-4 flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isPending}
                            className="h-9 rounded-md px-4 text-sm font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="flex h-9 items-center justify-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90"
                        >
                            {isPending ? "Saving..." : "Save Source"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
