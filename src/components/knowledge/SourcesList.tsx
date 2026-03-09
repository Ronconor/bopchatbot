"use client";

import { useTransition } from "react";
import { type KnowledgeSource } from "@/services/knowledge.service";
import { deleteKnowledgeSource } from "@/app/dashboard/knowledge-sources/actions";

export function SourcesList({
    sources,
}: {
    sources: KnowledgeSource[];
}) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = (id: string, type: string, contentUrl?: string) => {
        if (!window.confirm("Are you sure you want to delete this knowledge source?")) return;

        startTransition(async () => {
            await deleteKnowledgeSource(id, type, contentUrl);
        });
    };

    if (sources.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 p-12 text-center dark:border-zinc-800">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400 mb-4"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><line x1="16" x2="8" y1="13" y2="13" /><line x1="16" x2="8" y1="17" y2="17" /><line x1="10" x2="8" y1="9" y2="9" /></svg>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">No knowledge sources found</h3>
                <p className="text-sm text-zinc-500 mt-1 dark:text-zinc-400">
                    Add your first document or link to start training your AI assistant.
                </p>
            </div>
        );
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sources.map((source) => (
                <div
                    key={source.id}
                    className={`group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700 ${isPending ? "opacity-50 pointer-events-none" : ""}`}
                >
                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <span className="inline-flex items-center rounded-md bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-800 capitalize dark:bg-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700">
                                {source.type}
                            </span>
                            <button
                                onClick={() => handleDelete(source.id, source.type, source.content_url)}
                                className="text-zinc-400 hover:text-red-500 transition-colors"
                                title="Delete Source"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                            </button>
                        </div>
                        <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 line-clamp-1">
                            {source.title}
                        </h3>

                        {source.type === "link" && (
                            <a href={source.content_url} target="_blank" rel="noreferrer" className="text-xs text-blue-500 hover:underline mt-2 inline-block line-clamp-1">
                                {source.content_url}
                            </a>
                        )}
                        {source.type === "document" && (
                            <a href={source.content_url} target="_blank" rel="noreferrer" className="text-xs text-blue-500 hover:underline mt-2 inline-block line-clamp-1">
                                View Document
                            </a>
                        )}
                        {source.type === "text" && (
                            <p className="text-xs text-zinc-500 mt-2 line-clamp-2 dark:text-zinc-400">
                                {source.content_url}
                            </p>
                        )}
                    </div>
                    <div className="mt-4 border-t border-zinc-100 pt-3 dark:border-zinc-800 text-xs text-zinc-400">
                        Added on {new Date(source.created_at).toLocaleDateString()}
                    </div>
                </div>
            ))}
        </div>
    );
}
