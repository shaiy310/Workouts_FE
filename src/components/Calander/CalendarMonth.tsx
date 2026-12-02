import React from "react";
import { getLocalDateKey } from "@/utils";
import type { CalendarEvent } from "../../types";
import { cn } from "@/lib/utils";

const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface CalendarMonthProps {
    visibleMonth: Date;
    moveMonth: (offset: number) => void;
    eventsByDate: Record<string, CalendarEvent[]>;
    selectedDate: string;
    setSelectedDate: React.Dispatch<React.SetStateAction<string>>;
}

function CalendarMonth({
    visibleMonth,
    moveMonth,
    eventsByDate,
    selectedDate,
    setSelectedDate,
}: CalendarMonthProps) {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay() % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthLabel = visibleMonth.toLocaleDateString(undefined, {
        month: "long",
        year: "numeric",
    });
    return (
        <div className={cn("card", "calendar-card")}>
            <div className="calendar-month-controls" aria-label="Calendar month controls">
                <button type="button" onClick={() => moveMonth(-1)} aria-label="Previous month">
                    ‹
                </button>
                <strong aria-live="polite">{monthLabel}</strong>
                <button type="button" onClick={() => moveMonth(1)} aria-label="Next month">
                    ›
                </button>
            </div>
            <div className="calendar-grid calendar-weekdays" aria-hidden="true">
                {weekdayLabels.map((label) => (
                    <div key={label}>{label}</div>
                ))}
            </div>
            <div className="calendar-grid calendar-days">
                {Array.from({ length: firstWeekday }, (_, index) => (
                    <div
                        className="calendar-day calendar-day-empty"
                        key={`empty-${index}`}
                        aria-hidden="true"
                    />
                ))}
                {Array.from({ length: daysInMonth }, (_, index) => {
                    const day = index + 1;
                    const date = getLocalDateKey(new Date(year, month, day));
                    const dayEvents = eventsByDate[date] || [];
                    const hasWorkout = dayEvents.some((event) => event.type === "workout");
                    const hasWeightChange = dayEvents.some((event) => event.type === "weight");
                    const isToday = date === getLocalDateKey();

                    return (
                        <button
                            type="button"
                            key={date}
                            className={`calendar-day${date === selectedDate ? " selected" : ""}${isToday ? " today" : ""}`}
                            aria-pressed={date === selectedDate}
                            aria-label={`${new Date(year, month, day).toLocaleDateString(undefined, { month: "long", day: "numeric" })}${dayEvents.length ? `, ${dayEvents.length} activities` : ""}`}
                            onClick={() => setSelectedDate(date)}
                        >
                            <span className="calendar-day-number">{day}</span>
                            <span className="calendar-event-dots" aria-hidden="true">
                                {hasWorkout && <span className="event-dot workout-dot" />}
                                {hasWeightChange && <span className="event-dot weight-dot" />}
                            </span>
                        </button>
                    );
                })}
            </div>
            <div className="calendar-legend">
                <span>
                    <i className="event-dot workout-dot" /> Completed workout
                </span>
                <span>
                    <i className="event-dot weight-dot" /> Weight change
                </span>
            </div>
        </div>
    );
}

export default CalendarMonth;
