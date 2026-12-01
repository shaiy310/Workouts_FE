import React from "react";
import styles from "./Notification.module.css";
import type { NotificationOptions } from "../../types";

type AlignmentX = NonNullable<NotificationOptions["alignX"]>;
type AlignmentY = NonNullable<NotificationOptions["alignY"]>;

interface NotificationItem extends NotificationOptions {
    id: number;
    alignX: AlignmentX;
    alignY: AlignmentY;
}

type Notify = (options: NotificationOptions) => void;

const NotificationContext = React.createContext<Notify | null>(null);
const alignmentsX: AlignmentX[] = ["left", "middle", "right"];
const alignmentsY: AlignmentY[] = ["top", "middle", "bottom"];
const FADE_DURATION_MS = 250;

function isAlignmentX(value: unknown): value is AlignmentX {
    return alignmentsX.some((alignment) => alignment === value);
}

function isAlignmentY(value: unknown): value is AlignmentY {
    return alignmentsY.some((alignment) => alignment === value);
}

function NotificationCard({
    notification,
    onDismiss,
}: {
    notification: NotificationItem;
    onDismiss: (id: number) => void;
}) {
    const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const exitTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const isExitingRef = React.useRef(false);
    const [isExiting, setIsExiting] = React.useState(false);
    const timeout =
        typeof notification.timeout === "number" && Number.isFinite(notification.timeout)
            ? Math.max(0, notification.timeout)
            : 1.5;
    const isClickable = typeof notification.onClick === "function";

    const pauseTimer = React.useCallback(() => {
        if (isExitingRef.current) return;
        if (timerRef.current !== null) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    const expire = React.useCallback(() => {
        if (isExitingRef.current) return;
        isExitingRef.current = true;
        setIsExiting(true);
        exitTimerRef.current = setTimeout(
            () => onDismiss(notification.id),
            FADE_DURATION_MS,
        );
    }, [notification.id, onDismiss]);

    const resetTimer = React.useCallback(() => {
        if (isExitingRef.current) return;
        pauseTimer();
        timerRef.current = setTimeout(expire, timeout * 1000);
    }, [expire, pauseTimer, timeout]);

    React.useEffect(() => {
        resetTimer();
        return () => {
            pauseTimer();
            if (exitTimerRef.current !== null) clearTimeout(exitTimerRef.current);
        };
    }, [pauseTimer, resetTimer]);

    const Component = isClickable ? "button" : "div";
    const className = [
        styles.notification,
        isClickable && styles.clickable,
        isExiting && styles.exiting,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <Component
            type={isClickable ? "button" : undefined}
            className={className}
            role={isClickable ? "button" : "status"}
            aria-live="polite"
            tabIndex={isClickable ? 0 : undefined}
            onClick={() => notification.onClick?.()}
            onMouseEnter={pauseTimer}
            onMouseLeave={resetTimer}
            onFocus={pauseTimer}
            onBlur={resetTimer}
        >
            {notification.icon && (
                <span className={styles.icon} aria-hidden="true">
                    {notification.icon}
                </span>
            )}
            <span className={styles.message}>{notification.message}</span>
        </Component>
    );
}

export function NotificationProvider({ children }: { children: React.ReactNode }) {
    const [notifications, setNotifications] = React.useState<NotificationItem[]>([]);
    const nextId = React.useRef<number>(0);

    const notification = React.useCallback((options: NotificationOptions) => {
        const alignX = isAlignmentX(options.alignX) ? options.alignX : "middle";
        const alignY = isAlignmentY(options.alignY) ? options.alignY : "top";
        const id = nextId.current++;

        setNotifications((current) => [
            ...current,
            {
                id,
                alignX,
                alignY,
                message: options.message,
                icon: options.icon,
                timeout: options.timeout,
                onClick: options.onClick,
            },
        ]);
    }, []);

    const dismiss = React.useCallback((id: number) => {
        setNotifications((current) => current.filter((item) => item.id !== id));
    }, []);

    return (
        <NotificationContext.Provider value={notification}>
            {children}
            <div className={styles.viewport}>
                {alignmentsY.flatMap((alignY) =>
                    alignmentsX.map((alignX) => {
                        const alignedNotifications = notifications.filter(
                            (item) => item.alignX === alignX && item.alignY === alignY,
                        );
                        if (alignedNotifications.length === 0) return null;

                        return (
                            <div
                                key={`${alignX}-${alignY}`}
                                className={`${styles.stack} ${styles[`x${alignX}`]} ${styles[`y${alignY}`]}`}
                                data-align-x={alignX}
                                data-align-y={alignY}
                            >
                                {alignedNotifications.map((item) => (
                                    <NotificationCard
                                        key={item.id}
                                        notification={item}
                                        onDismiss={dismiss}
                                    />
                                ))}
                            </div>
                        );
                    }),
                )}
            </div>
        </NotificationContext.Provider>
    );
}

export function useNotification() {
    const notification = React.useContext(NotificationContext);
    if (!notification) {
        throw new Error("useNotification must be used inside NotificationProvider");
    }
    return notification;
}
