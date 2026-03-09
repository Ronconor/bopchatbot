import { createClient } from "@/utils/supabase/server";
import { ServiceResponse } from "./types";

export interface Conversation {
    id: string;
    lead_id?: string;
    account_id: string;
    status: string;
    created_at: string;
    updated_at: string;
}

export const ConversationsService = {
    async getConversationsByAccount(accountId: string): Promise<ServiceResponse<Conversation[]>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("conversations")
                .select("*")
                .eq("account_id", accountId)
                .order("updated_at", { ascending: false });

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error fetching conversations:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async getConversations(): Promise<ServiceResponse<Conversation[]>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("conversations")
                .select("*")
                .order("updated_at", { ascending: false });

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error fetching conversations:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async createConversation(data: { account_id: string; lead_id?: string }): Promise<ServiceResponse<Conversation>> {
        const supabase = await createClient();
        try {
            const { data: convData, error, status } = await supabase
                .from("conversations")
                .insert([{ ...data, status: "active" }])
                .select()
                .single();

            if (error) throw error;

            return { data: convData, error: null, status };
        } catch (error: any) {
            console.error("Error creating conversation:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },
};
