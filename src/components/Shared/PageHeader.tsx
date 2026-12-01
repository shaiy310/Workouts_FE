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
                        const variant = btn.isPrimary ? "primary" : "secondary";

                        return (
                            <LiquidButton
                                key={btn.text}
                                type="button"
                                className={`page-button page-button--${variant}`}
                                fillColor={`var(--page-header-${variant}-fill)`}
                                textColor={`var(--page-header-${variant}-text)`}
                                activeTextColor={`var(--page-header-${variant}-active-text)`}
                                borderColor={`var(--page-header-${variant}-border)`}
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
