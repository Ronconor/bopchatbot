"use client";

import { useState } from "react";
import { type KnowledgeSource } from "@/services/knowledge.service";
import { SourcesList } from "@/components/knowledge/SourcesList";
import { CreateSourceModal } from "@/components/knowledge/CreateSourceModal";

export function SourcesClientWrapper({
    accountId,
    initialSources = [],
}: {
    accountId: string;
    initialSources: KnowledgeSource[];
}) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-end">
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90"
                >
                    <svg className="mr-2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                    Add Source
                </button>
            </div>

            <SourcesList sources={initialSources} />

            <CreateSourceModal
                accountId={accountId}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}
