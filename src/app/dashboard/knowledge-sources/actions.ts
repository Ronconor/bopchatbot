"use server";

import { KnowledgeService } from "@/services/knowledge.service";
import { StorageService } from "@/services/storage.service";
import { revalidatePath } from "next/cache";

export interface KnowledgeFormState {
    error: string | null;
    success: boolean;
}

export async function createKnowledgeSource(prevState: KnowledgeFormState, formData: FormData): Promise<KnowledgeFormState> {
    // In a real scenario, this comes from the authenticated session context. 
    // For demonstration, we'll assume the front-end sends it or we fetch it securely in the action.
    const accountId = formData.get("accountId") as string;
    const type = formData.get("type") as string;
    const title = formData.get("title") as string;

    if (!accountId || !title || !type) {
        return { error: "Missing required fields.", success: false };
    }

    try {
        let contentUrl = "";

        if (type === "document") {
            const file = formData.get("file") as File;
            if (!file || file.size === 0) {
                return { error: "Please upload a valid document.", success: false };
            }

            const fileExt = file.name.split('.').pop();
            const filePath = `${accountId}/${crypto.randomUUID()}.${fileExt}`;
            const bucketName = "knowledge_documents";

            const { error: uploadError } = await StorageService.uploadFile(bucketName, filePath, file);
            if (uploadError) throw new Error(uploadError);

            contentUrl = await StorageService.getPublicUrl(bucketName, filePath);
        } else if (type === "link") {
            contentUrl = formData.get("url") as string;
            if (!contentUrl) return { error: "Please provide a valid URL.", success: false };
        } else if (type === "text") {
            contentUrl = formData.get("content") as string;
            if (!contentUrl) return { error: "Please provide text content.", success: false };
        }

        const { error: dbError } = await KnowledgeService.createSource({
            account_id: accountId,
            title,
            type,
            content_url: contentUrl,
        });

        if (dbError) throw new Error(dbError);

        revalidatePath("/dashboard/knowledge-sources");
        return { error: null, success: true };
    } catch (error: any) {
        console.error("Knowledge Source Creation Error:", error);
        return { error: error.message || "Failed to create source.", success: false };
    }
}

export async function deleteKnowledgeSource(id: string, type: string, contentUrl?: string) {
    try {
        if (type === "document" && contentUrl) {
            // Extract filepath from public URL to delete from storage.
            // E.g., https://.../knowledge_documents/account_id/uuid.pdf
            const urlParts = contentUrl.split("knowledge_documents/");
            if (urlParts.length > 1) {
                const filePath = urlParts[1];
                await StorageService.deleteFile("knowledge_documents", filePath);
            }
        }

        const { error } = await KnowledgeService.deleteSource(id);
        if (error) throw new Error(error);

        revalidatePath("/dashboard/knowledge-sources");
        return { success: true, error: null };
    } catch (error: any) {
        console.error("Knowledge Source Deletion Error:", error);
        return { success: false, error: error.message };
    }
}
