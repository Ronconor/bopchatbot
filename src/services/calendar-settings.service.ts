import { createClient } from "@/utils/supabase/server";
import { type ServiceResponse } from "./types";

export interface CalendarSettings {
    id?: string;
    account_id: string;
    is_active: boolean;
    available_days: number[]; // 0=Sun, 1=Mon, ..., 6=Sat
    start_hour: string; // HH:mm
    end_hour: string; // HH:mm
    slot_duration: number; // in minutes (e.g., 30, 60)
    created_at?: string;
    updated_at?: string;
}

export interface BlockedSlot {
    id?: string;
    account_id: string;
    blocked_date: string; // YYYY-MM-DD
    blocked_time: string; // HH:mm
    reason?: string;
    created_at?: string;
}

export const CalendarSettingsService = {
    async getSettings(accountId: string): Promise<ServiceResponse<CalendarSettings | null>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("calendar_settings")
                .select("*")
                .eq("account_id", accountId)
                .single();

            if (error && error.code !== 'PGRST116') throw error; // PGRST116 is "No rows found"

            return { data: data || null, error: null, status };
        } catch (error: any) {
            console.error("Error fetching calendar settings:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async upsertSettings(settings: Omit<CalendarSettings, "id" | "created_at" | "updated_at">): Promise<ServiceResponse<CalendarSettings>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("calendar_settings")
                .upsert(
                    { ...settings, updated_at: new Date().toISOString() },
                    { onConflict: 'account_id' }
                )
                .select()
                .single();

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error upserting calendar settings:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async getBlockedSlots(accountId: string): Promise<ServiceResponse<BlockedSlot[]>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("blocked_calendar_slots")
                .select("*")
                .eq("account_id", accountId)
                .order("blocked_date", { ascending: true });

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error fetching blocked slots:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async addBlockedSlot(slot: Omit<BlockedSlot, "id" | "created_at">): Promise<ServiceResponse<BlockedSlot>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("blocked_calendar_slots")
                .insert([slot])
                .select()
                .single();

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error inserting blocked slot:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async removeBlockedSlot(id: string): Promise<ServiceResponse<null>> {
        const supabase = await createClient();
        try {
            const { error, status } = await supabase
                .from("blocked_calendar_slots")
                .delete()
                .eq("id", id);

            if (error) throw error;

            return { data: null, error: null, status };
        } catch (error: any) {
            console.error("Error deleting blocked slot:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    }
};
