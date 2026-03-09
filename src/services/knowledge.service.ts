import { createClient } from "@/utils/supabase/server";
import { ServiceResponse } from "./types";

export interface KnowledgeSource {
    id: string;
    account_id: string;
    title: string;
    type: string; // doc, url, text
    content_url?: string;
    created_at: string;
}

export const KnowledgeService = {
    async getSources(): Promise<ServiceResponse<KnowledgeSource[]>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("knowledge_sources")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error fetching knowledge sources:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async getSourcesByAccount(accountId: string): Promise<ServiceResponse<KnowledgeSource[]>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("knowledge_sources")
                .select("*")
                .eq("account_id", accountId)
                .order("created_at", { ascending: false });

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error fetching knowledge sources:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async createSource(sourceData: Omit<KnowledgeSource, "id" | "created_at">): Promise<ServiceResponse<KnowledgeSource>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("knowledge_sources")
                .insert([sourceData])
                .select()
                .single();

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error creating source:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async deleteSource(id: string): Promise<ServiceResponse<null>> {
        const supabase = await createClient();
        try {
            const { error, status } = await supabase
                .from("knowledge_sources")
                .delete()
                .eq("id", id);

            if (error) throw error;

            return { data: null, error: null, status };
        } catch (error: any) {
            console.error("Error deleting source:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },
};
