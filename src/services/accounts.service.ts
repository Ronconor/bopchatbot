import { createClient } from "@/utils/supabase/server";
import { ServiceResponse } from "./types";

// Replace with your actual database row type once generated from Supabase CLI
export interface Account {
    id: string;
    name: string;
    created_at: string;
    status: string;
}

export const AccountsService = {
    async getAccounts(): Promise<ServiceResponse<Account[]>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("accounts")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error fetching accounts:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async getAccountById(id: string): Promise<ServiceResponse<Account>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("accounts")
                .select("*")
                .eq("id", id)
                .single();

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error fetching account:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },
};
