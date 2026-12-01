import React from "react";

import CalendarPage from "../../components/Calander/CalendarPage";
import { useAuth } from "../auth/AuthProvider";
import { getEvents, getResponseMessage } from "../../services/api";
import { getLocalDateKey } from "../../utils";
import KineticTextLoader from "../../components/ui/kinetic-text-loader";
import type { CalendarEvent } from "../../types";

const EVENT_PAGE_SIZE = 50;

export function CalendarFeature() {
    const { auth } = useAuth();
    const [events, setEvents] = React.useState<CalendarEvent[]>([]);
    const [eventsLoading, setEventsLoading] = React.useState(false);
    const [loadError, setLoadError] = React.useState("");
    const [visibleMonth, setVisibleMonth] = React.useState(() => {
        const today = new Date();
        return new Date(today.getFullYear(), today.getMonth(), 1);
    });

    function moveMonth(offset: number): void {
        setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + offset, 1));
    }

    const loadEvents = React.useCallback(
        async (signal: AbortSignal): Promise<void> => {
            if (!auth?.jwt) {
                setEvents([]);
                setEventsLoading(false);
                setLoadError("");
                return;
            }

            setEventsLoading(true);
            setLoadError("");
            try {
                const startDate = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
                const endDate = new Date(
                    visibleMonth.getFullYear(),
                    visibleMonth.getMonth() + 1,
                    1,
                );
                const eventsForMonth = [];
                let page = 0;
                let totalCount = Infinity;

                while (eventsForMonth.length < totalCount) {
                    const response = await getEvents(
                        auth.jwt,
                        {
                            start: getLocalDateKey(startDate),
                            end: getLocalDateKey(endDate),
                            page,
                            size: EVENT_PAGE_SIZE,
                        },
                        signal,
                    );
                    if (signal.aborted) return;

                    const result = response.data;
                    if (
                        !result ||
                        !Array.isArray(result.items) ||
                        !Number.isSafeInteger(result.totalCount) ||
                        result.totalCount < 0 ||
                        result.page !== page ||
                        !Number.isSafeInteger(result.size) ||
                        result.size <= 0
                    ) {
                        throw new Error("The calendar events response was invalid.");
                    }

                    eventsForMonth.push(...result.items);
                    totalCount = result.totalCount;
                    page += 1;
                    if (result.items.length === 0 && eventsForMonth.length < totalCount)
                        throw new Error("The calendar events response contained an empty page.");
                }

                if (!signal.aborted) setEvents(eventsForMonth);
            } catch (requestError) {
                if (!signal.aborted)
                    setLoadError(`Could not load events: ${getResponseMessage(requestError)}`);
            } finally {
                if (!signal.aborted) setEventsLoading(false);
            }
        },
        [auth?.jwt, visibleMonth],
    );

    React.useEffect(() => {
        const controller = new AbortController();
        loadEvents(controller.signal);

        return () => controller.abort();
    }, [loadEvents]);

    return (
        <>
            {eventsLoading && (
                <div className="card center">
                    <KineticTextLoader />
                </div>
            )}
            {loadError && <p role="alert">{loadError}</p>}
            {!loadError && (
                <CalendarPage events={events} visibleMonth={visibleMonth} moveMonth={moveMonth} />
            )}
        </>
    );
}
