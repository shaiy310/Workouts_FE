import React from "react";
import type { NamedObject } from "../../types";

export function Options({ options }: { options: NamedObject[] }) {
    return options.map((option) => {
        return (
            <option key={option.name} value={option.name}>
                {option.name}
            </option>
        );
    });
}

export default Options;
