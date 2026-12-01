import React from "react";

import styles from "./LoginForm.module.css";

import { Link } from "react-router-dom";

function LoginForm({ login }) {
    const userInput = React.useRef();
    const errRef = React.useRef();
    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [errorMessage, setErrorMessage] = React.useState("");
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    React.useEffect(() => {
        userInput.current.focus();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage(null);
        setIsSubmitting(true);

        try {
            await login(username, password);
        } catch (err) {
            if (!err.response) {
                setErrorMessage("No Server Response.");
                console.log({ err });
            } else if ([401, 403, 500].includes(err.response?.status)) {
                setErrorMessage(err.response.data);
            } else {
                setErrorMessage("Login failed, try again later.");
            }
            errRef.current.focus();
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form className={styles.card} onSubmit={handleSubmit}>
            <h2 className={styles.title}>Login</h2>
            <p className={styles.meta}>insert creds</p>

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
            <p ref={errRef} className={errorMessage ? styles.errmsg : styles.offscreen}>
                {errorMessage}
            </p>
            <small>
                Don't have an account? <Link to="/signup">Sign Up</Link>
            </small>
        </form>
    );
}

export default LoginForm;
