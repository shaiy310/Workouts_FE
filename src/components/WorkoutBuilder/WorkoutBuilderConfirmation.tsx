import React from "react";
import styles from "./WorkoutBuilder.module.css";

interface WorkoutBuilderConfirmationProps {
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => void;
    onCancel: () => void;
    isDestructive?: boolean;
}

function WorkoutBuilderConfirmation({
    title,
    description,
    confirmLabel,
    onConfirm,
    onCancel,
    isDestructive = false,
}: WorkoutBuilderConfirmationProps) {
    const dialogRef = React.useRef<HTMLElement>(null);
    const cancelRef = React.useRef<HTMLButtonElement>(null);
    const titleId = React.useId();
    const descriptionId = React.useId();

    React.useEffect(() => {
        const previouslyFocused =
            document.activeElement instanceof HTMLElement ? document.activeElement : null;
        cancelRef.current?.focus();
        return () => previouslyFocused?.focus();
    }, []);

    function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
        if (event.key === "Escape") {
            event.preventDefault();
            onCancel();
            return;
        }

        if (event.key !== "Tab" || !dialogRef.current) return;
        const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled])',
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement?.focus();
        }
    }

    return (
        <div
            className="overlay"
            onClick={(event) => {
                if (event.target === event.currentTarget) onCancel();
            }}
        >
            <section
                ref={dialogRef}
                className={styles.confirmationDialog}
                role="alertdialog"
                aria-modal="true"
                aria-labelledby={titleId}
                aria-describedby={descriptionId}
                onKeyDown={handleKeyDown}
            >
                <h2 id={titleId}>{title}</h2>
                <p id={descriptionId}>{description}</p>
                <div className={styles.confirmationActions}>
                    <button
                        ref={cancelRef}
                        type="button"
                        className={styles.button + " " + styles.buttonSecondary}
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        className={
                            styles.button +
                            " " +
                            (isDestructive ? styles.buttonDanger : styles.buttonPrimary)
                        }
                        onClick={onConfirm}
                    >
                        {confirmLabel}
                    </button>
                </div>
            </section>
        </div>
    );
}

export default WorkoutBuilderConfirmation;
