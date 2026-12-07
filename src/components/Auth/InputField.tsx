import { faCheck, faInfoCircle, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./AuthForm.module.css";
import React from "react";
import { cn } from "@/lib/utils";

function InputField({
    id,
    inputRef,
    label,
    type = "text",
    value,
    style,
    actionIcon,
    icon,
    autoComplete = "",
    showValidationIcon = true,
    isValid = false,
    toolTip,
    onChangeHandler,
    required = false,
}: {
    id: string;
    inputRef?: React.RefObject<HTMLInputElement | null>;
    label: string;
    type?: string;
    value: string;
    style: React.CSSProperties;
    autoComplete: string;
    showValidationIcon: boolean;
    isValid?: boolean;
    toolTip?: React.ReactElement;
    onChangeHandler?: ((e: React.ChangeEvent<HTMLInputElement>) => void) | null;
    required: boolean;
} & (
    | {
          actionIcon: React.ReactElement;
          icon?: never;
      }
    | {
          actionIcon?: never;
          icon: React.ReactElement;
      }
)) {
    const [isFocused, setIsFocused] = React.useState(false);
    const showToolTip = toolTip && value && isFocused && !isValid;

    return (
        <div className={cn(styles.inputBox, styles.anim)} style={style}>
            <input
                id={id}
                ref={inputRef}
                type={type}
                placeholder=""
                value={value}
                required={required}
                autoComplete={autoComplete}
                onChange={(e) => onChangeHandler && onChangeHandler(e)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
            />
            <label htmlFor={id}>
                {label}
                {showValidationIcon && isValid && (
                    <FontAwesomeIcon icon={faCheck} className={styles.valid} />
                )}
                {showValidationIcon && value && !isValid && (
                    <FontAwesomeIcon icon={faTimes} className={styles.invalid} />
                )}
            </label>
            {actionIcon || (
                <svg
                    className={styles.inputIcon}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    {icon}
                </svg>
            )}
            {showToolTip && (
                <p className={styles.instructions}>
                    <FontAwesomeIcon icon={faInfoCircle} />
                    {toolTip}
                </p>
            )}
        </div>
    );
}

export default InputField;
