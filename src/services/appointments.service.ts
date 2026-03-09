import { createClient } from "@/utils/supabase/server";
import { ServiceResponse } from "./types";

export interface Appointment {
    id: string;
    account_id: string;
    lead_id?: string;
    title: string;
    appointment_date: string; // YYYY-MM-DD
    appointment_time: string; // HH:mm
    status: string;
    created_at?: string;
}

export const AppointmentsService = {
    async getAppointmentsByAccount(accountId: string): Promise<ServiceResponse<Appointment[]>> {
        const supabase = await createClient();
        try {
            const { data, error, status } = await supabase
                .from("appointments")
                .select("*")
                .eq("account_id", accountId)
                .order("appointment_date", { ascending: true })
                .order("appointment_time", { ascending: true });

            if (error) throw error;

            return { data, error: null, status };
        } catch (error: any) {
            console.error("Error fetching appointments:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },

    async createAppointment(data: Omit<Appointment, "id" | "created_at">): Promise<ServiceResponse<Appointment>> {
        const supabase = await createClient();
        try {
            // Small defensive check for double booking on DB insertion could be complex here 
            // without PL/pgSQL, so we rely on the service/action logic to check beforehand.
            const { data: appointmentData, error, status } = await supabase
                .from("appointments")
                .insert([{ ...data, status: "scheduled" }])
                .select()
                .single();

            if (error) throw error;

            return { data: appointmentData, error: null, status };
        } catch (error: any) {
            console.error("Error creating appointment:", error);
            return { data: null, error: error.message, status: error.status || 500 };
        }
    },
};
