import React from "react";

import styles from "./LoginPage.module.css";
import { useAuth } from "../../features/auth/AuthProvider";
import { loginUser } from "../../services/api";

function LoginPage({ login }) {
    const userInput = React.useRef();
    const errRef = React.useRef();
    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [errorMessage, setErrorMessage] = React.useState("");
    const [success, setSuccess] = React.useState(false);

    React.useEffect(() => {
        userInput.current.focus();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await loginUser(username, password);
            login(username, res.data.jwt);

            setSuccess(true);
            setUsername("");
            setPassword("");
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
        }
    };

    return (
        <section className="loginPage">
            <h2>Login</h2>
            <p ref={errRef} className={errorMessage ? styles.errmsg : styles.offscreen}>
                {errorMessage}
            </p>
            <form className={styles.loginForm} onSubmit={handleSubmit}>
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
                <button type="submit" onClick={onLogin}>
                    Login
                </button>
            </form>
        </section>
    );
}

export default LoginPage;
