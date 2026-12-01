"use client";

import React from "react";
import "./KineticTextLoader.css";

type KineticTextLoaderProps = React.HTMLAttributes<HTMLDivElement> & {
    className?: string;
    text?: string;
};

export function KineticTextLoader({
    className,
    text = "Loading",
    ...props
}: KineticTextLoaderProps) {
    const letters = text.split("");

    return (
        <div
            className={`kinetic-text-loader${className ? ` ${className}` : ""}`}
            role="status"
            aria-label={text}
            {...props}
        >
            <div className="kinetic-text-loader__animation" aria-hidden="true">
                <span className="kinetic-text-loader__dot" />
                <p className="kinetic-text-loader__text">
                    {letters.map((character, index) => {
                        const classNames = ["kinetic-text-loader__letter"];
                        if (index === 0 && character.toUpperCase() === "L")
                            classNames.push("kinetic-text-loader__letter--l");
                        if (index === 4 && character.toLowerCase() === "i")
                            classNames.push("kinetic-text-loader__letter--i");

                        return (
                            <span className={classNames.join(" ")} key={`${character}-${index}`}>
                                {index === 4 && character.toLowerCase() === "i" && character === "i"
                                    ? "ı"
                                    : character}
                            </span>
                        );
                    })}
                </p>
            </div>
        </div>
    );
}

export default KineticTextLoader;
