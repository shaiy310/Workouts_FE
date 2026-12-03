import type React from "react";
import styles from "./WorkoutBuilder.module.css";

function ModifiedFieldLabel({
    children,
    isModified,
}: {
    children: React.ReactNode;
    isModified: boolean;
}) {
    return (
        <>
            {isModified && (
                <>
                    <span className={styles.modifiedMarker} aria-hidden="true">
                        *
                    </span>
                    <span className={styles.visuallyHidden}>Modified </span>
                </>
            )}
            {children}
        </>
    );
}

export default ModifiedFieldLabel;
