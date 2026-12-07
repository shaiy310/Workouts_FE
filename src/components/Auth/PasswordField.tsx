import React from "react";
import styles from "./AuthForm.module.css";
import InputField from "./InputField";

function PasswordField({
    id,
    inputRef,
    label = "Password",
    value,
    showValidationIcon = true,
    isValid = false,
    onChangeHandler,
    style,
}: {
    id: string;
    inputRef?: React.RefObject<HTMLInputElement | null>;
    label?: string;
    value: string;
    showValidationIcon: boolean;
    isValid?: boolean;
    onChangeHandler?: ((e: React.ChangeEvent<HTMLInputElement>) => void) | null;
    style: React.CSSProperties;
}) {
    const ref = inputRef || React.useRef<HTMLInputElement>(null);
    const [showPassword, setShowPassword] = React.useState(false);

    const EYE_OPEN_ICON = (
        <>
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />
        </>
    );

    const EYE_OFF_ICON = (
        <>
            <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
            <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
            <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
            <line x1="2" x2="22" y1="2" y2="22" />
        </>
    );

    function toggleShowPassword() {
        if (!value) return;
        setShowPassword(!showPassword);
        ref.current?.focus();
    }
    let toggleButton = (
        <button
            type="button"
            className={styles.togglePW}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            onClick={toggleShowPassword}
        >
            <svg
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
                {showPassword ? EYE_OFF_ICON : EYE_OPEN_ICON}
            </svg>
        </button>
    );

    return (
        <InputField
            id={id}
            inputRef={ref}
            label={label}
            type={showPassword ? "text" : "password"}
            value={value}
            style={style}
            actionIcon={toggleButton}
            autoComplete="off"
            showValidationIcon={showValidationIcon}
            isValid={isValid}
            toolTip={
                <div>
                    Password should include:
                    <br />* uppercase letter
                    <br />* lowercase letter
                    <br />* digit
                </div>
            }
            onChangeHandler={onChangeHandler}
            required
        />
    );
}

export default PasswordField;
