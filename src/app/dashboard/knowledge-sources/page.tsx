import { getUserSession } from "@/utils/supabase/auth-helpers";
import { KnowledgeService } from "@/services/knowledge.service";
import { SourcesClientWrapper } from "@/components/knowledge/SourcesClientWrapper";
import { redirect } from "next/navigation";

export default async function KnowledgeSourcesPage() {
    const session = await getUserSession();
    if (!session) redirect("/auth/login");

    // In a real multi-tenant app, we derive the account ID from the user profile.
    // We use the user ID as a fallback / abstraction for now.
    const accountId = session.id;

    const { data: sources, error } = await KnowledgeService.getSourcesByAccount(accountId);

    return (
        <div className="flex flex-col gap-8 w-full max-w-7xl mx-auto p-4 md:p-8">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight">Knowledge Base</h1>
                <p className="mt-2 text-zinc-500 dark:text-zinc-400">
                    Upload documents, add links, and provide text to train your custom AI model.
                </p>
            </div>

            <SourcesClientWrapper
                accountId={accountId}
                initialSources={sources || []}
            />
        </div>
    );
}
