import React from "react";

import "./PageHeader.css";
import { LiquidButton } from "../ui/liquid-button";

function PageHeader({ title, eyebrow, description, buttons }) {
    return (
        <header className="page-header">
            <div className="page-header__content">
                <p className="page-eyebrow">{eyebrow}</p>
                <h2>{title}</h2>
                <p>{description}</p>
            </div>

            {buttons && (
                <div className="page-header__actions">
                    {buttons.map((btn) => {
                        return (
                            <LiquidButton
                                key={btn.text}
                                type="button"
                                // variant={btn.isPrimary ? "accent" : "default"}
                                className={"page-button"}
                                onClick={btn.onClick}
                            >
                                {btn.text}
                            </LiquidButton>
                        );
                    })}
                </div>
            )}
        </header>
    );
}

export default PageHeader;
