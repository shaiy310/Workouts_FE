import React from "react";

function ActivityEventItem({ event }) {
    const getEventData = (event) => {
        return event.type === "workout"
            ? `${event.workoutName}: ${event.workoutDescription}`
            : `${event.exerciseName}: ${event.prevWeight} kg → ${event.newWeight} kg`;
    };

    return (
        <li className={`event-card ${event.type}`} key={event.id}>
            <span className="event-card-icon" aria-hidden="true">
                {event.type === "workout" ? (
                    "✓"
                ) : (
                    <svg viewBox="0 0 24 24" focusable="false">
                        <path d="M12 3v18m-3-15 3-3 3 3m-6 12 3 3 3-3" />
                    </svg>
                )}
            </span>
            <div>
                <strong>
                    {event.type === "workout" ? "Workout completed" : "Exercise weight updated"}
                </strong>
                <p>{getEventData(event)}</p>
            </div>
        </li>
    );
}

export default ActivityEventItem;
