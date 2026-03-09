"use client";

import { useActionState, useEffect, useState } from "react";
import { type CalendarSettings, type BlockedSlot } from "@/services/calendar-settings.service";
import { saveCalendarSettingsAction, blockSlotAction, unblockSlotAction, type DashboardActionState } from "@/app/dashboard/appointments/actions";

const DAYS = [
    { value: 1, label: "Monday" },
    { value: 2, label: "Tuesday" },
    { value: 3, label: "Wednesday" },
    { value: 4, label: "Thursday" },
    { value: 5, label: "Friday" },
    { value: 6, label: "Saturday" },
    { value: 0, label: "Sunday" },
];

export function CalendarSettingsForm({
    accountId,
    initialSettings,
    blockedSlots = [],
}: {
    accountId: string;
    initialSettings: CalendarSettings | null;
    blockedSlots: BlockedSlot[];
}) {
    const [state, formAction, isPending] = useActionState(saveCalendarSettingsAction, { error: null, success: false });
    const [blockState, blockAction, isBlockPending] = useActionState(blockSlotAction, { error: null, success: false });

    // State for optimistic UI in checkboxes
    const [activeDays, setActiveDays] = useState<number[]>(initialSettings?.available_days || [1, 2, 3, 4, 5]);

    const toggleDay = (dayValue: number) => {
        setActiveDays(prev =>
            prev.includes(dayValue) ? prev.filter(d => d !== dayValue) : [...prev, dayValue]
        );
    };

    const handleUnblock = async (id: string) => {
        if (!window.confirm("Are you sure you want to unblock this slot?")) return;
        await unblockSlotAction(id);
    };

    return (
        <div className="flex flex-col gap-8 lg:flex-row">
            <div className="flex-1 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                <h3 className="mb-4 text-lg font-bold">General Settings</h3>

                {state.success && (
                    <div className="mb-4 rounded-md bg-green-50 p-3 text-sm text-green-600 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-900">
                        Settings saved successfully.
                    </div>
                )}
                {state.error && (
                    <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-900">
                        {state.error}
                    </div>
                )}

                <form action={formAction} className="flex flex-col gap-6">
                    <input type="hidden" name="accountId" value={accountId} />

                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            name="is_active"
                            value="true"
                            defaultChecked={initialSettings?.is_active ?? false}
                            className="h-5 w-5 rounded border-zinc-300 dark:border-zinc-700"
                        />
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold">Enable Calendar Bookings</span>
                            <span className="text-xs text-zinc-500">Allow users to schedule appointments.</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold">Working Days</label>
                        <div className="flex flex-wrap gap-2">
                            {DAYS.map((day) => (
                                <label key={day.value} className={`flex cursor-pointer items-center justify-center rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${activeDays.includes(day.value) ? 'border-zinc-900 bg-zinc-900 text-zinc-50 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900' : 'border-zinc-200 bg-transparent text-zinc-500 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800'}`}>
                                    <input
                                        type="checkbox"
                                        name={`day_${day.value}`}
                                        value="true"
                                        checked={activeDays.includes(day.value)}
                                        onChange={() => toggleDay(day.value)}
                                        className="sr-only"
                                    />
                                    {day.label}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="start_hour" className="text-sm font-semibold">Start Hour</label>
                            <input type="time" name="start_hour" id="start_hour" defaultValue={initialSettings?.start_hour || "09:00"} className="h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm focus:border-zinc-900 focus:outline-none dark:border-zinc-800" />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="end_hour" className="text-sm font-semibold">End Hour</label>
                            <input type="time" name="end_hour" id="end_hour" defaultValue={initialSettings?.end_hour || "17:00"} className="h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm focus:border-zinc-900 focus:outline-none dark:border-zinc-800" />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="slot_duration" className="text-sm font-semibold">Slot Duration (in minutes)</label>
                        <select name="slot_duration" id="slot_duration" defaultValue={initialSettings?.slot_duration || 30} className="h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 text-sm focus:border-zinc-900 focus:outline-none dark:border-zinc-800">
                            <option value="15">15 mins</option>
                            <option value="30">30 mins</option>
                            <option value="45">45 mins</option>
                            <option value="60">60 mins (1 hour)</option>
                            <option value="120">120 mins (2 hours)</option>
                        </select>
                    </div>

                    <button type="submit" disabled={isPending} className="mt-2 flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900">
                        {isPending ? "Saving..." : "Save Settings"}
                    </button>
                </form>
            </div>

            <div className="flex-1 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="mb-4 text-lg font-bold">Manual Overrides</h3>
                <p className="mb-6 text-sm text-zinc-500">Block specific dates and times when you are not available.</p>

                <form action={blockAction} className="mb-8 flex flex-col gap-4 rounded-lg bg-white p-4 shadow-sm border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950">
                    <input type="hidden" name="accountId" value={accountId} />
                    {blockState.error && <p className="text-xs text-red-500">{blockState.error}</p>}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold uppercase text-zinc-500">Date</label>
                            <input type="date" name="blocked_date" required className="h-8 w-full rounded-sm border border-zinc-200 bg-transparent px-2 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-700" />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold uppercase text-zinc-500">Time</label>
                            <input type="time" name="blocked_time" required className="h-8 w-full rounded-sm border border-zinc-200 bg-transparent px-2 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-700" />
                        </div>
                    </div>
                    <button type="submit" disabled={isBlockPending} className="h-8 w-full rounded border border-zinc-200 bg-zinc-100 text-xs font-semibold hover:bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700">
                        {isBlockPending ? "Blocking..." : "Block Slot"}
                    </button>
                </form>

                <h4 className="text-sm font-semibold mb-2 text-zinc-900 dark:text-zinc-50">Blocked Slots</h4>
                {blockedSlots.length === 0 ? (
                    <p className="text-xs text-zinc-500 italic">No manual overrides added yet.</p>
                ) : (
                    <ul className="space-y-2 max-h-48 overflow-y-auto pr-2">
                        {blockedSlots.map(slot => (
                            <li key={slot.id} className="flex items-center justify-between rounded-md border border-zinc-200 bg-white px-3 py-2 shadow-xs dark:border-zinc-800 dark:bg-zinc-950">
                                <span className="text-xs font-medium">{slot.blocked_date} @ {slot.blocked_time}</span>
                                <button type="button" onClick={() => handleUnblock(slot.id!)} className="text-xs text-red-500 hover:text-red-700 underline">
                                    Unblock
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
