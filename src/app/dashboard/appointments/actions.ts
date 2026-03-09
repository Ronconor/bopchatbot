"use server";

import { revalidatePath } from "next/cache";
import { type CalendarSettings, CalendarSettingsService } from "@/services/calendar-settings.service";
import { AppointmentsService } from "@/services/appointments.service";

export interface DashboardActionState {
    error: string | null;
    success: boolean;
}

export async function saveCalendarSettingsAction(prevState: DashboardActionState, formData: FormData): Promise<DashboardActionState> {
    const accountId = formData.get("accountId") as string;
    const is_active = formData.get("is_active") === "true";
    const start_hour = (formData.get("start_hour") as string) || "09:00";
    const end_hour = (formData.get("end_hour") as string) || "17:00";
    const slot_duration = parseInt((formData.get("slot_duration") as string) || "30", 10);

    // Extract selected days (checkboxes named like "day_1", "day_2")
    const available_days: number[] = [];
    for (let i = 0; i <= 6; i++) {
        if (formData.get(`day_${i}`) === "true") {
            available_days.push(i);
        }
    }

    if (!accountId) return { error: "Missing account context", success: false };

    try {
        const { error } = await CalendarSettingsService.upsertSettings({
            account_id: accountId,
            is_active,
            start_hour,
            end_hour,
            slot_duration,
            available_days,
        });

        if (error) throw new Error(error);

        revalidatePath("/dashboard/appointments");
        return { error: null, success: true };
    } catch (error: any) {
        console.error("Failed to save settings:", error);
        return { error: error.message || "Failed to update settings.", success: false };
    }
}

export async function blockSlotAction(prevState: DashboardActionState, formData: FormData): Promise<DashboardActionState> {
    const accountId = formData.get("accountId") as string;
    const dateStr = formData.get("blocked_date") as string;
    const timeStr = formData.get("blocked_time") as string;

    if (!accountId || !dateStr || !timeStr) return { error: "Date and Time are required", success: false };

    try {
        const { error } = await CalendarSettingsService.addBlockedSlot({
            account_id: accountId,
            blocked_date: dateStr,
            blocked_time: timeStr,
            reason: "Manual Block",
        });

        if (error) throw new Error(error);

        revalidatePath("/dashboard/appointments");
        return { error: null, success: true };
    } catch (error: any) {
        console.error("Failed to block slot:", error);
        return { error: error.message || "Failed to block this slot.", success: false };
    }
}

export async function unblockSlotAction(id: string) {
    try {
        const { error } = await CalendarSettingsService.removeBlockedSlot(id);
        if (error) throw new Error(error);

        revalidatePath("/dashboard/appointments");
        return { success: true, error: null };
    } catch (error: any) {
        console.error("Failed to unblock slot:", error);
        return { success: false, error: error.message };
    }
}

/**
 * Public Booking logic
 */
export async function bookAppointmentAction(accountId: string, dateStr: string, timeStr: string, leadIdStr?: string) {
    try {
        // 1. Re-verify the slot is not already taken
        const { data: existingApps } = await AppointmentsService.getAppointmentsByAccount(accountId);
        const isTaken = existingApps?.some(
            (app) => app.appointment_date === dateStr && app.appointment_time === timeStr && app.status !== "cancelled"
        );

        if (isTaken) {
            throw new Error("This slot is already booked. Please choose another one.");
        }

        // 2. Book
        const { data, error } = await AppointmentsService.createAppointment({
            account_id: accountId,
            lead_id: leadIdStr || undefined,
            title: `Meeting with lead ${leadIdStr || 'unknown'}`,
            appointment_date: dateStr,
            appointment_time: timeStr,
            status: "scheduled",
        });

        if (error) throw new Error(error);

        return { success: true, error: null };
    } catch (error: any) {
        console.error("Failed to book appointment:", error);
        return { success: false, error: error.message };
    }
}
