import React from "react";
import styles from "./AuthForm.module.css";
import { cn } from "@/lib/utils";
import { faCheck, faL, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function PasswordInput({
    id,
    inputRef,
    value,
    isValid,
    onChangeHandler,
    showIcons = true,
}: {
    id: string;
    inputRef?: React.RefObject<HTMLInputElement | null>;
    value: string;
    isValid?: boolean;
    onChangeHandler?: ((e: React.ChangeEvent<HTMLInputElement>) => void) | null;
    showIcons: boolean;
}) {
    const ref = inputRef || React.useRef<HTMLInputElement>(null);
    const [showPassword, setShowPassword] = React.useState(false);
    const [isFocused, setIsFocused] = React.useState(false);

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

    return (
        <div
            className={cn(styles.inputBox, styles.anim)}
            style={{ "--D": 3, "--S": 20 } as React.CSSProperties}
        >
            <input
                id={id}
                ref={ref}
                type={showPassword ? "text" : "password"}
                placeholder=""
                value={value}
                required
                autoComplete="off"
                onChange={(e) => onChangeHandler && onChangeHandler(e)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
            />
            <label htmlFor={id}>
                Password
                {showIcons && isValid && (
                    <FontAwesomeIcon icon={faCheck} className={styles.valid} />
                )}
                {showIcons && value && !isValid && (
                    <FontAwesomeIcon icon={faTimes} className={styles.invalid} />
                )}
            </label>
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
        </div>
    );
}

function AuthForm() {
    const [isRegister, setIsRegister] = React.useState(true);
    const [shouldShowToast, setShouldShowToast] = React.useState(false);
    const toastTimer = React.useRef(-1);
    let toastText = "";

    const [regUsername, setRegUsername] = React.useState("");
    const [regPassword, setRegPassword] = React.useState("");

    const [loginUsername, setLoginUsername] = React.useState("");
    const [loginPassword, setLoginPassword] = React.useState("");

    function showToast(message: any) {
        toastText = message;
        setShouldShowToast(true);
        if (toastTimer.current != -1) {
            clearTimeout(toastTimer.current);
        }
        toastTimer.current = setTimeout(() => setShouldShowToast(false), 3200);
    }

    const HandleLoginSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const user = loginUsername.trim();
        showToast(`Welcome back, ${user || "member"}. Signed in.`);
        e.target.reset();
    };

    const HandleRegisterSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const user = regUsername.trim();
        showToast(`Account created for ${user || "new member"}. Switching to Sign In.`);
        e.target.reset();
        setTimeout(() => setIsRegister(false), 700);
    };

    return (
        <section className={styles.authForm}>
            <div className={styles.formBorder}>
                <section className={cn(styles.authCard, isRegister && styles.active)}>
                    <div className={styles.curvedShape} aria-hidden="true"></div>
                    <div className={styles.curvedShape2} aria-hidden="true"></div>

                    <section
                        className={cn(styles.formBox, styles.login)}
                        inert={isRegister}
                        aria-label="Sign in"
                    >
                        <span
                            className={cn(styles.eyebrow, styles.anim)}
                            style={{ "--D": 0, "--S": 17 } as React.CSSProperties}
                        >
                            Member Access
                        </span>
                        <h1
                            className={cn(styles.formTitle, styles.anim)}
                            style={{ "--D": 1, "--S": 18 } as React.CSSProperties}
                        >
                            Sign In
                        </h1>
                        <form>
                            <div
                                className={cn(styles.inputBox, styles.anim)}
                                style={{ "--D": 2, "--S": 19 } as React.CSSProperties}
                            >
                                <input
                                    type="text"
                                    id="loginUsername"
                                    name="username"
                                    placeholder=" "
                                    required
                                    autoComplete="username"
                                />
                                <label htmlFor="loginUsername">Username</label>
                                <svg
                                    className={styles.inputIcon}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M20 21a8 8 0 0 0-16 0" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>

                            <PasswordInput
                                id="loginPassword"
                                value={loginPassword}
                                isValid={loginPassword.length > 6}
                                onChangeHandler={(e) => setLoginPassword(e.target.value)}
                                showIcons={false}
                            />

                            <button
                                type="submit"
                                className={cn(styles.submitBtn, styles.anim)}
                                style={{ "--D": 4, "--S": 21 } as React.CSSProperties}
                            >
                                Sign In
                            </button>

                            <p
                                className={cn(styles.switchRow, styles.anim)}
                                style={{ "--D": 5, "--S": 22 } as React.CSSProperties}
                            >
                                Don't have an account?
                                <button
                                    type="button"
                                    className={styles.switchBtn}
                                    id="toRegister"
                                    onClick={() => setIsRegister(true)}
                                >
                                    Sign Up
                                </button>
                            </p>
                        </form>
                    </section>

                    <aside
                        className={cn(styles.infoContent, styles.login)}
                        aria-hidden={isRegister}
                    >
                        <span
                            className={cn(styles.goldBadge, styles.anim)}
                            style={{ "--D": 0, "--S": 17 } as React.CSSProperties}
                        >
                            Fit1337
                        </span>
                        <h2
                            className={cn(styles.goldHeading, styles.anim)}
                            style={{ "--D": 1, "--S": 18 } as React.CSSProperties}
                        >
                            Welcome
                            <br />
                            <em>Back!</em>
                        </h2>
                        <p
                            className={cn(styles.infoCopy, styles.anim)}
                            style={{ "--D": 2, "--S": 19 } as React.CSSProperties}
                        >
                            We're delighted to have you with us again. Sign in to pick up right
                            where you left off.
                        </p>
                    </aside>

                    <section
                        className={cn(styles.formBox, styles.register)}
                        inert={!isRegister}
                        aria-label="Create account"
                    >
                        <span
                            className={cn(styles.eyebrow, styles.anim)}
                            style={{ "--D": 17, "--S": 0 } as React.CSSProperties}
                        >
                            New Membership
                        </span>
                        <h1
                            className={cn(styles.formTitle, styles.anim)}
                            style={{ "--D": 18, "--S": 1 } as React.CSSProperties}
                        >
                            Register
                        </h1>
                        <form id="registerForm" onSubmit={HandleRegisterSubmit}>
                            <div
                                className={cn(styles.inputBox, styles.anim)}
                                style={{ "--D": 19, "--S": 2 } as React.CSSProperties}
                            >
                                <input
                                    type="text"
                                    id="regUsername"
                                    name="username"
                                    placeholder=" "
                                    required
                                    autoComplete="username"
                                    value={regUsername}
                                    onChange={(e) => setRegUsername(e.target.value)}
                                />
                                <label htmlFor="regUsername">Username</label>
                                <svg
                                    className={styles.inputIcon}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M20 21a8 8 0 0 0-16 0" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>

                            <div
                                className={cn(styles.inputBox, styles.anim)}
                                style={{ "--D": 20, "--S": 3 } as React.CSSProperties}
                            >
                                <input
                                    type="email"
                                    id="regEmail"
                                    name="email"
                                    placeholder=" "
                                    required
                                    autoComplete="email"
                                />
                                <label htmlFor="regEmail">Email</label>
                                <svg
                                    className={styles.inputIcon}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                            </div>

                            <PasswordInput
                                id="regPassword"
                                value={regPassword}
                                isValid={regPassword.length > 6}
                                onChangeHandler={(e) => setRegPassword(e.target.value)}
                                showIcons
                            />

                            <button
                                type="submit"
                                className={cn(styles.submitBtn, styles.anim)}
                                style={{ "--D": 22, "--S": 5 } as React.CSSProperties}
                            >
                                Register
                            </button>

                            <p
                                className={cn(styles.switchRow, styles.anim)}
                                style={{ "--D": 23, "--S": 6 } as React.CSSProperties}
                            >
                                Already have an account?
                                <button
                                    type="button"
                                    className={styles.switchBtn}
                                    id="toLogin"
                                    onClick={() => setIsRegister(false)}
                                >
                                    Sign In
                                </button>
                            </p>
                        </form>
                    </section>

                    <aside
                        className={cn(styles.infoContent, styles.register)}
                        aria-hidden={!isRegister}
                    >
                        <span
                            className={cn(styles.goldBadge, styles.anim)}
                            style={{ "--D": 17, "--S": 0 } as React.CSSProperties}
                        >
                            Fit1337
                        </span>
                        <h2
                            className={cn(styles.goldHeading, styles.anim)}
                            style={{ "--D": 18, "--S": 1 } as React.CSSProperties}
                        >
                            <em>Welcome!</em>
                        </h2>
                        <p
                            className={cn(styles.infoCopy, styles.anim)}
                            style={{ "--D": 19, "--S": 2 } as React.CSSProperties}
                        >
                            We're delighted to have you here. Create your account in seconds and
                            reach out anytime you need assistance.
                        </p>
                    </aside>
                </section>
            </div>

            {shouldShowToast && (
                <div
                    className={cn(styles.toast, styles.show)}
                    id="toast"
                    role="status"
                    aria-live="polite"
                >
                    <span className={styles.toastDot} aria-hidden="true"></span>
                    <span id="toastText">{toastText}</span>
                </div>
            )}
        </section>
    );
}

export default AuthForm;
