import React from "react";

import styles from "./Auth.module.css";

import { Link } from "react-router-dom";
import { isAxiosError } from "axios";
import { cn } from "@/lib/utils";

function LoginForm({ login, customClassName} : { login: (username: string, password: string) => Promise<void> , customClassName : string}) {
    const userInput = React.useRef<HTMLInputElement>(null);
    const errRef = React.useRef<HTMLParagraphElement>(null);
    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [errorMessage, setErrorMessage] = React.useState("");
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    React.useEffect(() => {
        userInput.current?.focus();
    }, []);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        setErrorMessage("");
        setIsSubmitting(true);

        try {
            await login(username, password);
        } catch (err: unknown) {
            if (!isAxiosError(err) || !err.response) {
                setErrorMessage("No Server Response.");
                console.log({ err });
            } else if ([401, 403, 500].includes(err.response?.status)) {
                setErrorMessage(
                    typeof err.response.data === "string"
                        ? err.response.data
                        : "Login failed, try again later.",
                );
            } else {
                setErrorMessage("Login failed, try again later.");
            }
            errRef.current?.focus();
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form className={cn(styles.card, customClassName)} onSubmit={handleSubmit}>
            <h2 className={styles.title}>Login</h2>
            <p className={styles.meta}>welcome back</p>

            <input
                type="text"
                ref={userInput}
                name="username"
                autoComplete="none"
                placeholder="username"
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                type="password"
                name="password"
                placeholder="password"
                onChange={(e) => setPassword(e.target.value)}
            />
            <button name="Submit" type="submit" disabled={!username || !password}>
                {isSubmitting ? "Signing in..." : "Sign In"}
            </button>
            {errorMessage && (
                <p ref={errRef} className={styles.errmsg}>
                    {errorMessage}
                </p>
            )}
            <small>
                Don't have an account? <Link to="/signup">Sign Up</Link>
            </small>
        </form>
    );
}

export default LoginForm;
