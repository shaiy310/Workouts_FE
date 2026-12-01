import React from "react";
import { getLocalDateKey } from "@/utils";
import "./CalendarPage.css";
import PageHeader from "../Shared/PageHeader";
import CalendarMonth from "./CalendarMonth";
import SelectedDayEvents from "./SelectedDayEvents";
import type { CalendarEvent } from "../../types";

interface CalendarPageProps {
    events: CalendarEvent[];
    visibleMonth: Date;
    moveMonth: (offset: number) => void;
}

function CalendarPage({ events, visibleMonth, moveMonth }: CalendarPageProps) {
    const [selectedDate, setSelectedDate] = React.useState(() => getLocalDateKey());
    const eventsByDate = events.reduce<Record<string, CalendarEvent[]>>((groupedEvents, event) => {
        groupedEvents[event.date] = [...(groupedEvents[event.date] || []), event];
        return groupedEvents;
    }, {});
    const selectedEvents = (eventsByDate[selectedDate] || []).reduce<CalendarEvent[]>(
        (groupedEvents, event) => {
        if (event.type !== "weight") {
            groupedEvents.push(event);
            return groupedEvents;
        }

        const existingEvent = groupedEvents.find(
            (groupedEvent) =>
                groupedEvent.type === "weight" && groupedEvent.exerciseName === event.exerciseName,
        );
        if (existingEvent?.type === "weight") {
            existingEvent.newWeight = event.newWeight;
        } else {
            groupedEvents.push({ ...event });
        }
        return groupedEvents;
        },
        [],
    );
    const selectedDateLabel = new Date(`${selectedDate}T12:00:00`).toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    return (
        <section className="calendar-page" aria-labelledby="calendar-title">
            <PageHeader
                title="Activity calendar"
                eyebrow="YOUR TRAINING HISTORY"
                description="Completed workouts and exercise weight changes, all in one place."
            />

            <div className="calendar-layout">
                <CalendarMonth
                    visibleMonth={visibleMonth}
                    moveMonth={moveMonth}
                    eventsByDate={eventsByDate}
                    selectedDate={selectedDate}
                    setSelectedDate={setSelectedDate}
                />

                <SelectedDayEvents dateLabel={selectedDateLabel} events={selectedEvents} />
            </div>
        </section>
    );
}

export default CalendarPage;
