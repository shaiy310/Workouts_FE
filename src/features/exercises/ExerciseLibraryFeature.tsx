import React from "react";

import ExerciseLibraryPage from "../../components/Library/ExerciseLibraryPage";
import { getEvents, getWeightEventSummary, getResponseMessage } from "../../services/api";
import { useAppState } from "../app/AppStateProvider";
import { useAuth } from "../auth/AuthProvider";
import { KineticTextLoader } from "../../components/ui/kinetic-text-loader";
import type { WeightEvent, WeightEventSummary, WeightHistoryPage } from "../../types";

const WEIGHT_HISTORY_PAGE_SIZE = 20;

function isWeightSummaryMap(value: unknown): value is Record<string, WeightEventSummary> {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function ExerciseLibraryFeature() {
    const { exercises, weights } = useAppState();
    const { auth } = useAuth();
    const [weightEventSummary, setWeightEventSummary] =
        React.useState<Record<string, WeightEventSummary> | null>(null);
    const [summaryLoading, setSummaryLoading] = React.useState(false);
    const [summaryError, setSummaryError] = React.useState("");
    const [weightHistoryByExercise, setWeightHistoryByExercise] = React.useState<
        Record<string, WeightHistoryPage>
    >({});
    const [historyLoading, setHistoryLoading] = React.useState(false);
    const [historyError, setHistoryError] = React.useState("");
    const historyRequest = React.useRef<AbortController | null>(null);

    React.useEffect(() => {
        let active = true;
        const controller = new AbortController();
        historyRequest.current?.abort();
        historyRequest.current = null;
        setWeightEventSummary(null);
        setWeightHistoryByExercise({});
        setHistoryLoading(false);
        setHistoryError("");

        if (!auth?.jwt) {
            setSummaryLoading(false);
            setSummaryError("");
            return () => controller.abort();
        }

        setSummaryLoading(true);
        setSummaryError("");
        getWeightEventSummary(auth.jwt, undefined, controller.signal)
            .then((response) => {
                if (!isWeightSummaryMap(response.data))
                    throw new Error("The weight summary response was invalid.");
                if (active) setWeightEventSummary(response.data);
            })
            .catch((requestError) => {
                if (active && !controller.signal.aborted)
                    setSummaryError(
                        `Could not load weight summaries: ${getResponseMessage(requestError)}`,
                    );
            })
            .finally(() => {
                if (active) setSummaryLoading(false);
            });

        return () => {
            active = false;
            controller.abort();
            historyRequest.current?.abort();
        };
    }, [auth?.jwt]);

    const loadWeightHistory = React.useCallback(
        async (exerciseName: string, page = 0): Promise<void> => {
            if (!auth?.jwt || !exerciseName) return;
            if (page === 0 && weightHistoryByExercise[exerciseName]) {
                setHistoryError("");
                return;
            }

            historyRequest.current?.abort();
            const controller = new AbortController();
            historyRequest.current = controller;
            setHistoryLoading(true);
            setHistoryError("");

            try {
                const response = await getEvents(
                    auth.jwt,
                    {
                        exerciseName,
                        eventType: "weight",
                        page,
                        size: WEIGHT_HISTORY_PAGE_SIZE,
                    },
                    controller.signal,
                );
                const result = response.data;
                if (
                    !result ||
                    !Array.isArray(result.items) ||
                    !Number.isSafeInteger(result.totalCount) ||
                    result.totalCount < 0 ||
                    !Number.isInteger(result.page) ||
                    result.page !== page ||
                    !Number.isSafeInteger(result.size) ||
                    result.size <= 0 ||
                    result.items.some((event) => event.type !== "weight")
                ) {
                    throw new Error("The weight history response was invalid.");
                }

                if (controller.signal.aborted) return;
                setWeightHistoryByExercise((current) => {
                    const previousItems = page === 0 ? [] : (current[exerciseName]?.items ?? []);
                    return {
                        ...current,
                        [exerciseName]: {
                            ...result,
                            items: [...previousItems, ...result.items] as WeightEvent[],
                        },
                    };
                });
            } catch (requestError) {
                if (!controller.signal.aborted)
                    setHistoryError(
                        `Could not load weight history: ${getResponseMessage(requestError)}`,
                    );
            } finally {
                if (!controller.signal.aborted) {
                    setHistoryLoading(false);
                    if (historyRequest.current === controller) historyRequest.current = null;
                }
            }
        },
        [auth?.jwt, weightHistoryByExercise],
    );

    if (!exercises) {
        return <KineticTextLoader />;
    }

    return (
        <ExerciseLibraryPage
            exercises={exercises}
            weights={weights}
            weightEventSummary={weightEventSummary}
            summaryLoading={summaryLoading}
            summaryError={summaryError}
            weightHistoryByExercise={weightHistoryByExercise}
            historyLoading={historyLoading}
            historyError={historyError}
            onLoadWeightHistory={loadWeightHistory}
        />
    );
}
