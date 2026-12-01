import React from "react";

import "./ObjectDirectoryList.css";

function ObjectDirectoryList({
    objects,
    selectedObjectId,
    onSelect,
    title = "All objects",
    ariaLabel = "Objects",
}) {
    const [search, setSearch] = React.useState("");
    const searchId = React.useId();
    const objectButtons = React.useRef(new Map());
    const normalizedSearch = search.trim().toLocaleLowerCase();
    const matchingObjects = objects.filter((object) => {
        const searchableText = `${object.name} ${object.description ?? ""}`.toLocaleLowerCase();
        return searchableText.includes(normalizedSearch);
    });
    const selectedIndex = matchingObjects.findIndex((object) => object.id === selectedObjectId);
    const tabStopObjectId = selectedIndex >= 0 ? selectedObjectId : matchingObjects[0]?.id;

    function handleKeyDown(event, index) {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();

        const nextIndex = index + (event.key === "ArrowDown" ? 1 : -1);
        const nextObject = matchingObjects[nextIndex];
        if (!nextObject) return;

        onSelect(nextObject.id);
        objectButtons.current.get(nextObject.id)?.focus();
    }

    return (
        <aside className="object-directory" aria-label={ariaLabel}>
            <div className="object-directory-heading">
                <h3>{title}</h3>
                <span
                    aria-label={`${matchingObjects.length} ${
                        matchingObjects.length === 1 ? "result" : "results"
                    }`}
                    aria-live="polite"
                >
                    {matchingObjects.length}
                </span>
            </div>
            {objects.length > 0 && (
                <div className="object-directory-search">
                    <label htmlFor={searchId}>Search {ariaLabel.toLowerCase()}</label>
                    <input
                        id={searchId}
                        type="search"
                        value={search}
                        placeholder="By name or description"
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>
            )}
            {matchingObjects.length > 0 ? (
                <ul>
                    {matchingObjects.map((object, index) => {
                        const isSelected = object.id === selectedObjectId;
                        return (
                            <li key={object.id}>
                                <button
                                    ref={(button) => {
                                        if (button) {
                                            objectButtons.current.set(object.id, button);
                                        } else {
                                            objectButtons.current.delete(object.id);
                                        }
                                    }}
                                    type="button"
                                    tabIndex={object.id === tabStopObjectId ? 0 : -1}
                                    className={`object-directory-item${isSelected ? " selected" : ""}`}
                                    aria-current={isSelected ? "true" : undefined}
                                    onClick={() => onSelect(object.id)}
                                    onKeyDown={(event) => handleKeyDown(event, index)}
                                >
                                    <span>{object.name}</span>
                                    <span className="object-list-chevron" aria-hidden="true">
                                        ›
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <p className="object-directory-empty" aria-live="polite">
                    {objects.length > 0
                        ? `No matching ${ariaLabel.toLowerCase()} found.`
                        : `No ${ariaLabel.toLowerCase()} available.`}
                </p>
            )}
        </aside>
    );
}

export default ObjectDirectoryList;
