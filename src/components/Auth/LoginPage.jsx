import React from "react";

import styles from "./LoginPage.module.css";

function LoginPage({ login }) {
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
            } else if (err.response?.status === 403) {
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
        <section className="loginPage">
            <form className={styles.loginForm} onSubmit={handleSubmit}>
                <h2>Login</h2>
                <p ref={errRef} className={errorMessage ? styles.errmsg : styles.offscreen}>
                    {errorMessage}
                </p>
                <div className={styles.loginFormGroup}>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        ref={userInput}
                        id="username"
                        name="username"
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div className={styles.loginFormGroup}>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit">{isSubmitting ? "Signing in..." : "Sign In"}</button>
            </form>
        </section>
    );
}

export default LoginPage;
