import type React from "react";

export type EntityId = string | number;

export interface NamedObject {
    id?: EntityId;
    editorKey?: string;
    name: string;
    description?: string;
}

export interface Exercise extends NamedObject {
    equipment: string;
    muscle_group?: string;
    imagePath?: string;
    weight?: number;
}

export interface ExercisePrescription {
    editorKey?: string;
    name: string;
    reps: number;
}

export interface WorkoutSet {
    editorKey?: string;
    num: number;
    setNumber?: number;
    rest: number;
    exercises: ExercisePrescription[];
}

export interface Workout extends NamedObject {
    workoutId?: EntityId;
    description?: string;
    emphasis?: string;
    duration?: number;
    notes?: string;
    sets: WorkoutSet[];
}

export interface WorkoutEvent {
    id?: EntityId;
    date: string;
    type: "workout";
    workoutName: string;
    workoutDescription?: string;
}

export interface WeightEvent {
    id?: EntityId;
    date: string;
    type: "weight";
    exerciseName: string;
    prevWeight: number;
    newWeight: number;
}

export type CalendarEvent = WorkoutEvent | WeightEvent;

export interface WeightHistoryPage {
    items: WeightEvent[];
    totalCount: number;
    page: number;
    size: number;
}

export interface WeightEventSummary {
    weightChangeCount: number;
    latestEventAt?: string;
}

export interface Auth {
    username: string;
    jwt: string;
}

export type NamedMap<T> = Record<string, T>;

export interface NotificationOptions {
    alignX?: "left" | "middle" | "right";
    alignY?: "top" | "middle" | "bottom";
    message: React.ReactNode;
    icon?: React.ReactNode;
    timeout?: number;
    onClick?: () => void;
}
