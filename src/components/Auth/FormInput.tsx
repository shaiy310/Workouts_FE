import React from "react";
import styles from "./Auth.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faInfoCircle, faTimes } from "@fortawesome/free-solid-svg-icons";

function FormInput({
    id,
    label,
    type="text",
    inputRef,
    value,
    isValid = false,
    isFocused = false,
    autoComplete="off",
    onChangeHandler = null,
    onFocusHandler = null,
    onBlurHandler = null,
    required = false,
    showIcons = false,
    hint,
}: {
        id: string;
        label: string;
        type?: string;
        inputRef?: React.RefObject<HTMLInputElement | null>;
        value: string;
        isValid?: boolean;
        isFocused?: boolean;
        autoComplete?: string;
        onChangeHandler?: ((e: React.ChangeEvent<HTMLInputElement>) => void) | null;
        onFocusHandler?: (() => void) | null;
        onBlurHandler?: (() => void) | null;
        required?: boolean;
        showIcons?: boolean;
        hint?: any;
}) {
    const showValidIcon = showIcons && isValid;
    const showInvalidIcon = showIcons && value && !isValid;
    const showHint = hint && value && isFocused && !isValid;

    return (
        <div className={styles.formGroup}>
            <label htmlFor={id} className={styles.label}>
                {label}:
                {showValidIcon && (
                    <FontAwesomeIcon
                        icon={faCheck}
                        className={styles.valid}
                    />
                )}
                {showInvalidIcon && (
                    <FontAwesomeIcon
                        icon={faTimes}
                        className={styles.invalid}
                    />
                )}
            </label>
            <input
                type={type}
                id={id}
                ref={inputRef}
                autoComplete={autoComplete}
                onChange={(e) => onChangeHandler && onChangeHandler(e)}
                onFocus={() => onFocusHandler && onFocusHandler()}
                onBlur={() => onBlurHandler && onBlurHandler()}
                value={value}
                required={required}
            />
            {showHint && (
                <p className={styles.instructions}>
                    <FontAwesomeIcon icon={faInfoCircle} />
                    {hint}
                </p>
            )}
        </div>
    );
}

export default FormInput;