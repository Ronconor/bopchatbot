import { getUserSession } from "@/utils/supabase/auth-helpers";
import { CalendarSettingsService } from "@/services/calendar-settings.service";
import { AppointmentsService } from "@/services/appointments.service";
import { CalendarSettingsForm } from "@/components/appointments/CalendarSettingsForm";
import { AppointmentsList } from "@/components/appointments/AppointmentsList";
import { redirect } from "next/navigation";

export default async function AppointmentsPage() {
    const session = await getUserSession();
    if (!session) redirect("/auth/login");

    const accountId = session.id;

    const [settingsRes, blockedRes, appointmentsRes] = await Promise.all([
        CalendarSettingsService.getSettings(accountId),
        CalendarSettingsService.getBlockedSlots(accountId),
        AppointmentsService.getAppointmentsByAccount(accountId),
    ]);

    return (
        <div className="flex flex-col gap-10">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight">Appointments & Calendar</h1>
                <p className="mt-2 text-zinc-500 dark:text-zinc-400">
                    Manage your availability rules, block timeslots, and view upcoming meetings.
                </p>
            </div>

            <div className="flex flex-col gap-6">
                <h2 className="text-xl font-bold tracking-tight">Upcoming Appointments</h2>
                <AppointmentsList appointments={appointmentsRes.data || []} />
            </div>

            <div className="flex flex-col gap-6">
                <h2 className="text-xl font-bold tracking-tight">Availability Settings</h2>
                <CalendarSettingsForm
                    accountId={accountId}
                    initialSettings={settingsRes.data}
                    blockedSlots={blockedRes.data || []}
                />
            </div>
        </div>
    );
}
