"use server";

import { CalendarSettingsService } from "@/services/calendar-settings.service";
import { AppointmentsService } from "@/services/appointments.service";

export async function getAvailableSlotsAction(accountId: string, startDateStr: string, endDateStr: string) {
    try {
        const [settingsRes, blockedRes, appointmentsRes] = await Promise.all([
            CalendarSettingsService.getSettings(accountId),
            CalendarSettingsService.getBlockedSlots(accountId),
            AppointmentsService.getAppointmentsByAccount(accountId),
        ]);

        const settings = settingsRes.data;
        if (!settings || !settings.is_active) {
            return { slots: {}, error: "Calendar is not active for this account." };
        }

        const { available_days, start_hour, end_hour, slot_duration } = settings;
        const blockedSlots = blockedRes.data || [];
        const appointments = appointmentsRes.data || [];

        // Simple date iteration logic
        const startObj = new Date(startDateStr);
        const endObj = new Date(endDateStr);
        const availableSlotsMap: Record<string, string[]> = {};

        for (let d = new Date(startObj); d <= endObj; d.setDate(d.getDate() + 1)) {
            const dayOfWeek = d.getDay();

            // Skip if account doesn't work on this day
            if (!available_days.includes(dayOfWeek)) continue;

            const dateStr = d.toISOString().split("T")[0];
            const dailySlots: string[] = [];

            // Parse times
            const [startH, startM] = start_hour.split(":").map(Number);
            const [endH, endM] = end_hour.split(":").map(Number);

            let currentMin = startH * 60 + startM;
            const endMin = endH * 60 + endM;

            while (currentMin + slot_duration <= endMin) {
                const h = Math.floor(currentMin / 60);
                const m = currentMin % 60;
                const timeStr = `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;

                // Check if blocked by admin manually
                const isBlocked = blockedSlots.some(b => b.blocked_date === dateStr && b.blocked_time.startsWith(timeStr));

                // Check if already booked
                const isBooked = appointments.some(app => app.appointment_date === dateStr && app.appointment_time.startsWith(timeStr) && app.status !== "cancelled");

                if (!isBlocked && !isBooked) {
                    dailySlots.push(timeStr);
                }

                currentMin += slot_duration;
            }

            if (dailySlots.length > 0) {
                availableSlotsMap[dateStr] = dailySlots;
            }
        }

        return { slots: availableSlotsMap, error: null };
    } catch (error: any) {
        console.error("Failed to fetch slots:", error);
        return { slots: {}, error: error.message };
    }
}
