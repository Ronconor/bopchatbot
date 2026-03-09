import { createClient } from "@/utils/supabase/server";
import { ServiceResponse } from "./types";

export interface Message {
    id: string;
    conversation_id: string;
    sender_type: "user" | "bot" | "agent";
    content: string;
    created_at: string;
}

export const MessagesService = {
    async getMessagesByConversation(conversationId: string): Promise<ServiceResponse<Message[]>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("messages")
                .select("*")
                .eq("conversation_id", conversationId)
                .order("created_at", { ascending: true });

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error(`Error fetching messages for conv ${conversationId}:`, error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async createMessage(data: { conversation_id: string; content: string; sender_type: "user" | "bot" | "agent" }): Promise<ServiceResponse<Message>> {
        const supabase = await createClient();
        try {
            const { data: messageData, error, status } = await supabase
                .from("messages")
                .insert([data])
                .select()
                .single();

            if (error) throw error;

            return { data: messageData, error: null, status };
        } catch (error: any) {
            console.error("Error creating message:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },
};
