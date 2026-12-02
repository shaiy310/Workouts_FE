import React from "react";
import ActivityEventItem from "./ActivityEventItem";
import type { CalendarEvent } from "../../types";
import { cn } from "@/lib/utils";

function SelectedDayEvents({ dateLabel, events }: { dateLabel: string; events: CalendarEvent[] }) {
    return (
        <aside className={cn("card", "calendar-events")} aria-live="polite">
            <h3>{dateLabel}</h3>
            {events.length === 0 ? (
                <div className="calendar-empty-state">
                    <span className="empty-calendar-icon" aria-hidden="true">
                        ＋
                    </span>
                    <p>No activity logged for this day.</p>
                    <span>Complete a workout or update an exercise weight to see it here.</span>
                </div>
            ) : (
                <ul className="event-list">
                    {events.map((event) => (
                        <ActivityEventItem key={event.id} event={event} />
                    ))}
                </ul>
            )}
        </aside>
    );
}

export default SelectedDayEvents;
