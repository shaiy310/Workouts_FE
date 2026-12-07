import React from "react";
import styles from "./AuthForm.module.css";
import { cn } from "@/lib/utils";
import { isAxiosError } from "axios";
import { useAuth } from "@/features/auth/AuthProvider";
import { getResponseMessage } from "@/services/api";
import InputField from "./InputField";
import PasswordField from "./PasswordField";

const USER_REGEX = /^[A-z][A-z0-9-_]{3,23}$/;

function AuthForm() {
    const { login, register } = useAuth();
    const [isRegister, setIsRegister] = React.useState(true);
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [toastText, setToastText] = React.useState("");
    const toastTimer = React.useRef(-1);

    const [regUsername, setRegUsername] = React.useState("");
    const [regPassword, setRegPassword] = React.useState("");
    const [regConfirmPassword, setRegConfirmPassword] = React.useState("");

    const [loginUsername, setLoginUsername] = React.useState("");
    const [loginPassword, setLoginPassword] = React.useState("");

    const userValidation = (s: string) => USER_REGEX.test(s);
    const passwordValidation = (s: string) => s.length >= 6;

    function showToast(message: any) {
        setToastText(message);
        if (toastTimer.current != -1) {
            clearTimeout(toastTimer.current);
        }
        toastTimer.current = setTimeout(() => setToastText(""), 3200);
    }

    const HandleLoginSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await login(loginUsername, loginPassword);
        } catch (err: unknown) {
            if (!isAxiosError(err) || !err.response) {
                showToast("No Server Response.");
                console.log({ err });
            } else if ([401, 403, 500].includes(err.response?.status)) {
                showToast(
                    typeof err.response.data === "string"
                        ? err.response.data
                        : "Login failed, try again later.",
                );
            } else {
                showToast("Login failed, try again later.");
            }
        } finally {
            setIsSubmitting(false);
        }
        showToast(`Welcome back, ${loginUsername || "member"}. Signed in.`);
        e.target.reset();
    };

    const HandleRegisterSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!userValidation(regUsername) || !passwordValidation(regPassword)) {
            showToast("Invalid credentials.");
            return;
        }

        try {
            await register(regUsername, regPassword);
        } catch (err: unknown) {
            showToast(getResponseMessage(err));
            return;
        }

        showToast(`Account created for ${regUsername}. Switching to Sign In.`);
        e.target.reset();
        setIsRegister(false);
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
                        <form onSubmit={HandleLoginSubmit}>
                            <InputField
                                id={loginUsername}
                                label="Username"
                                value={loginUsername}
                                style={{ "--D": 2, "--S": 19 } as React.CSSProperties}
                                icon={
                                    <>
                                        <path d="M20 21a8 8 0 0 0-16 0" />
                                        <circle cx="12" cy="7" r="4" />
                                    </>
                                }
                                autoComplete="off"
                                showValidationIcon={false}
                                onChangeHandler={(e) => setLoginUsername(e.target.value)}
                                required
                            />

                            <PasswordField
                                id="loginPassword"
                                value={loginPassword}
                                isValid={loginPassword.length > 6}
                                onChangeHandler={(e) => setLoginPassword(e.target.value)}
                                showValidationIcon={false}
                                style={{ "--D": 3, "--S": 20 } as React.CSSProperties}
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
                        <form onSubmit={HandleRegisterSubmit}>
                            <InputField
                                id={regUsername}
                                label="Username"
                                value={regUsername}
                                style={{ "--D": 19, "--S": 2 } as React.CSSProperties}
                                icon={
                                    <>
                                        <path d="M20 21a8 8 0 0 0-16 0" />
                                        <circle cx="12" cy="7" r="4" />
                                    </>
                                }
                                autoComplete="off"
                                showValidationIcon={true}
                                isValid={userValidation(regUsername)}
                                onChangeHandler={(e) => setRegUsername(e.target.value)}
                                required
                            />

                            <PasswordField
                                id="regPassword"
                                value={regPassword}
                                style={{ "--D": 21, "--S": 4 } as React.CSSProperties}
                                showValidationIcon
                                isValid={passwordValidation(regPassword)}
                                onChangeHandler={(e) => setRegPassword(e.target.value)}
                            />

                            <PasswordField
                                id="regConfirmPassword"
                                label="Confirm Password"
                                value={regConfirmPassword}
                                style={{ "--D": 22, "--S": 5 } as React.CSSProperties}
                                showValidationIcon
                                isValid={Boolean(regPassword) && regConfirmPassword === regPassword}
                                onChangeHandler={(e) => setRegConfirmPassword(e.target.value)}
                            />

                            <button
                                type="submit"
                                className={cn(styles.submitBtn, styles.anim)}
                                style={{ "--D": 23, "--S": 6 } as React.CSSProperties}
                            >
                                Register
                            </button>

                            <p
                                className={cn(styles.switchRow, styles.anim)}
                                style={{ "--D": 24, "--S": 7 } as React.CSSProperties}
                            >
                                Already have an account?
                                <button
                                    type="button"
                                    className={styles.switchBtn}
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

            {toastText && (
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
