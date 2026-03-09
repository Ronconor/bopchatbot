import { createClient } from "@/utils/supabase/server";
import { ServiceResponse } from "./types";

export interface Lead {
    id: string;
    account_id?: string;
    email: string;
    name?: string;
    status: string;
    phone?: string;
    city?: string;
    country?: string;
    created_at: string;
}

export const LeadsService = {
    async getLeadsByAccount(accountId: string): Promise<ServiceResponse<Lead[]>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("leads")
                .select("*")
                .eq("account_id", accountId)
                .order("created_at", { ascending: false });

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error fetching leads:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async getLeads(): Promise<ServiceResponse<Lead[]>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("leads")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error fetching leads:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async createLead(leadData: Omit<Lead, "id" | "status" | "created_at">): Promise<ServiceResponse<Lead>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("leads")
                .insert([{ ...leadData, status: "new" }])
                .select()
                .single();

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error creating lead:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },
};
