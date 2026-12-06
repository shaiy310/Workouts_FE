import { Equipment, weightVariations } from "./constants";
import type { Exercise, NamedObject } from "./types";

export function exportAsJsonFile(data: unknown, filename = "data.json"): void {
    const blob = new Blob([JSON.stringify(data, null, 4)], {
        type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

export function sortObjectsByName<T extends NamedObject>(objects: Record<string, T>): T[] {
    return Object.entries(objects)
        .map(([name, details]) => ({ ...details, name }))
        .sort((first, second) => first.name.localeCompare(second.name));
}

export function getLocalDateKey(date = new Date()): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export function inferEquipment(name: string): string {
    const n = String(name || "").toLowerCase();
    if (n.includes("dumbbell")) return Equipment.DUMBBELL;
    if (n.includes("barbell")) return Equipment.BARBELL;
    if (n.includes("machine") || n.includes("seated") || n.includes("leg") || n.includes("calf"))
        return Equipment.MACHINE;
    if (n.includes("dip") || n.includes("plank") || n.includes("body")) return Equipment.BODYWEIGHT;
    return Equipment.BODYWEIGHT;
}

export function getWeightTooltip(equipment: string, weightValue: number): string {
    const variation = weightVariations[equipment]?.[weightValue ?? -1] || "BW";
    return `${equipment}: ${variation}`;
}

export function getExerciseImage(
    exercises: Record<string, Exercise>,
    exerciseName: string,
): string[] {
    const image = exercises[exerciseName]?.image_path;
    return image ? [image] : [];
}
