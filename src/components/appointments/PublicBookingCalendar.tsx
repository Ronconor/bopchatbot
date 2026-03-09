"use client";

import { useState, useEffect } from "react";
import { getAvailableSlotsAction } from "@/app/calendar/actions";
import { bookAppointmentAction } from "@/app/dashboard/appointments/actions";

export function PublicBookingCalendar({
    accountId,
    leadId,
}: {
    accountId: string;
    leadId?: string;
}) {
    const [slotsMap, setSlotsMap] = useState<Record<string, string[]>>({});
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [isBooking, setIsBooking] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        // Fetch next 14 days
        const today = new Date();
        const twoWeeksLater = new Date();
        twoWeeksLater.setDate(today.getDate() + 14);

        const startStr = today.toISOString().split("T")[0];
        const endStr = twoWeeksLater.toISOString().split("T")[0];

        getAvailableSlotsAction(accountId, startStr, endStr).then((res) => {
            if (res.error) {
                setErrorMsg(res.error);
            } else {
                setSlotsMap(res.slots);
                // By default, select first available date
                const firstAvail = Object.keys(res.slots).sort()[0];
                if (firstAvail) setSelectedDate(firstAvail);
            }
            setLoading(false);
        });
    }, [accountId]);

    const handleBooking = async () => {
        if (!selectedDate || !selectedTime) return;
        setIsBooking(true);
        setErrorMsg(null);

        const res = await bookAppointmentAction(accountId, selectedDate, selectedTime, leadId);

        if (res.success) {
            setSuccess(true);
        } else {
            setErrorMsg(res.error || "Failed to book appointment.");
        }
        setIsBooking(false);
    };

    if (loading) {
        return <div className="p-8 text-center text-zinc-500">Loading availability...</div>;
    }

    if (errorMsg && !success && Object.keys(slotsMap).length === 0) {
        return <div className="p-8 text-center text-red-500">{errorMsg}</div>;
    }

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-center bg-green-50 rounded-2xl border border-green-200 dark:bg-green-900/10 dark:border-green-900/30">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500 mb-4"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                <h3 className="text-xl font-bold text-green-700 dark:text-green-400">Appointment Confirmed!</h3>
                <p className="mt-2 text-green-600 dark:text-green-500">
                    Your meeting has been successfully scheduled for {selectedDate} at {selectedTime}.
                </p>
            </div>
        );
    }

    const availableDates = Object.keys(slotsMap).sort();

    return (
        <div className="flex flex-col gap-6 md:flex-row max-w-3xl border border-zinc-200 bg-white rounded-2xl overflow-hidden shadow-xl dark:border-zinc-800 dark:bg-zinc-950 mx-auto">
            {/* Date Selector */}
            <div className="flex-1 border-r border-zinc-100 dark:border-zinc-900 p-6">
                <h3 className="text-lg font-bold mb-4">Select Date</h3>
                {availableDates.length === 0 ? (
                    <p className="text-sm text-zinc-500">No availability in the next 14 days.</p>
                ) : (
                    <div className="grid grid-cols-2 gap-2">
                        {availableDates.map(date => {
                            const d = new Date(date);
                            const dayName = d.toLocaleDateString("en-US", { weekday: 'short' });
                            const dayNum = d.getDate();
                            const monthName = d.toLocaleDateString("en-US", { month: 'short' });

                            const isSelected = selectedDate === date;
                            return (
                                <button
                                    key={date}
                                    onClick={() => {
                                        setSelectedDate(date);
                                        setSelectedTime(null);
                                    }}
                                    className={`flex flex-col items-center justify-center rounded-xl border p-3 transition-colors ${isSelected
                                        ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:border-zinc-50 dark:text-zinc-900"
                                        : "border-zinc-200 bg-transparent text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700"
                                        }`}
                                >
                                    <span className="text-xs font-medium uppercase opacity-80">{monthName} {dayName}</span>
                                    <span className="text-xl font-bold mt-1">{dayNum}</span>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Time Selector */}
            <div className="w-full md:w-64 bg-zinc-50 p-6 dark:bg-zinc-900">
                <h3 className="text-lg font-bold mb-4">Select Time</h3>
                {!selectedDate ? (
                    <p className="text-sm text-zinc-500">Choose a date first.</p>
                ) : (
                    <div className="flex flex-col gap-2 h-[280px] overflow-y-auto pr-2">
                        {(slotsMap[selectedDate] || []).map(time => {
                            const isSelected = selectedTime === time;
                            return (
                                <button
                                    key={time}
                                    onClick={() => setSelectedTime(time)}
                                    className={`rounded-lg border px-4 py-3 text-sm font-semibold transition-all ${isSelected
                                            ? "border-zinc-900 bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:border-zinc-50 dark:text-zinc-900 shadow-md transform scale-[1.02]"
                                            : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                                        }`}
                                >
                                    {time}
                                </button>
                            );
                        })}
                    </div>
                )}

                <div className="mt-6">
                    <button
                        onClick={handleBooking}
                        disabled={!selectedTime || isBooking}
                        className="flex w-full items-center justify-center rounded-lg bg-zinc-900 px-4 py-3 text-sm font-bold text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 disabled:opacity-50 disabled:pointer-events-none dark:bg-zinc-50 dark:text-zinc-900"
                    >
                        {isBooking ? "Booking..." : "Confirm Booking"}
                    </button>
                    {errorMsg && <p className="mt-2 text-center text-xs text-red-500">{errorMsg}</p>}
                </div>
            </div>
        </div>
    );
}
