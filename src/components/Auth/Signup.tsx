import React from "react";

import styles from "./Signup.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faTimes, faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { createUser } from "../../services/api";
import { Link } from "react-router-dom";
import { getResponseMessage } from "../../services/api";

const USER_REGEX = /^[A-z][A-z0-9-_]{3,23}$/;

function Signup() {
    const userInput = React.useRef<HTMLInputElement>(null);
    const [username, setUsername] = React.useState("");
    const [isValidUsername, setIsValidUsername] = React.useState(false);
    const [isUsernameFocused, setIsUsernameFocused] = React.useState(false);

    const [password, setPassword] = React.useState("");
    const [isValidPassword, setIsValidPassword] = React.useState(false);
    const [isPasswordFocused, setIsPasswordFocused] = React.useState(false);

    const [confirmPassword, setConfirmPassword] = React.useState("");
    const [isValidConfirmPassword, setIsValidConfirmPassword] = React.useState(false);

    const [errorMessage, setErrorMessage] = React.useState("");
    const [success, setSuccess] = React.useState(false);

    const userValidation = (s: string) => USER_REGEX.test(s);
    const passwordValidation = (s: string) => s.length >= 6;

    React.useEffect(() => {
        userInput.current?.focus();
    }, []);

    React.useEffect(() => {
        const result = userValidation(username);
        setIsValidUsername(result);
    }, [username]);

    React.useEffect(() => {
        setIsValidPassword(passwordValidation(password));
        setIsValidConfirmPassword(confirmPassword === password);
    }, [password, confirmPassword]);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();

        if (!userValidation(username) || !passwordValidation(password)) {
            setErrorMessage("Invalid credentials.");
            return;
        }

        try {
            const res = await createUser(username, password);
            setSuccess(true);
        } catch (err: unknown) {
            setErrorMessage(getResponseMessage(err));
        }
    };

    return (
        <section className="signup-page">
            {!success && (
                <div className={styles.signupLayout}>
                    <p className={errorMessage ? styles.errmsg : styles.offscreen}>
                        {errorMessage}
                    </p>
                    <h2>Sign Up</h2>
                    <form onSubmit={handleSubmit} className={styles.signupForm}>
                        {/* <div className="form-group"> */}
                        <label htmlFor="signup-username">
                            Username:
                            <FontAwesomeIcon
                                icon={faCheck}
                                className={isValidUsername ? styles.valid : styles.hide}
                            />
                            <FontAwesomeIcon
                                icon={faTimes}
                                className={
                                    username && !isValidUsername ? styles.invalid : styles.hide
                                }
                            />
                        </label>
                        <input
                            type="text"
                            id="signup-username"
                            ref={userInput}
                            autoComplete="off"
                            onChange={(e) => setUsername(e.target.value)}
                            onFocus={() => setIsUsernameFocused(true)}
                            onBlur={() => setIsUsernameFocused(false)}
                            value={username}
                            required
                        />
                        <p
                            id="uinote"
                            className={
                                username && isUsernameFocused && !isValidUsername
                                    ? styles.instructions
                                    : styles.offscreen
                            }
                        >
                            <FontAwesomeIcon icon={faInfoCircle} />
                            TODO: instructions for useername
                        </p>
                        {/* </div> */}
                        {/* <div className="form-group"> */}
                        <label htmlFor="signup-password">
                            Password:
                            <FontAwesomeIcon
                                icon={faCheck}
                                className={isValidPassword ? styles.valid : styles.hide}
                            />
                            <FontAwesomeIcon
                                icon={faTimes}
                                className={
                                    password && !isValidPassword ? styles.invalid : styles.hide
                                }
                            />
                        </label>
                        <input
                            type="password"
                            id="signup-password"
                            onChange={(e) => setPassword(e.target.value)}
                            onFocus={() => setIsPasswordFocused(true)}
                            onBlur={() => setIsPasswordFocused(false)}
                            value={password}
                            required
                        />
                        <p
                            id="pwdnote"
                            className={
                                password && isPasswordFocused && !isValidPassword
                                    ? styles.instructions
                                    : styles.offscreen
                            }
                        >
                            <FontAwesomeIcon icon={faInfoCircle} />
                            instructions for password
                        </p>
                        {/* </div> */}
                        {/* <div className="form-group"> */}
                        <label htmlFor="signup-confirm-password">
                            Confirm Password:
                            <FontAwesomeIcon
                                icon={faCheck}
                                className={
                                    confirmPassword && isValidConfirmPassword
                                        ? styles.valid
                                        : styles.hide
                                }
                            />
                            <FontAwesomeIcon
                                icon={faTimes}
                                className={
                                    confirmPassword && !isValidConfirmPassword
                                        ? styles.invalid
                                        : styles.hide
                                }
                            />
                        </label>
                        <input
                            type="password"
                            id="signup-confirm-password"
                            name="signup-confirm-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        {/* </div> */}
                        <button
                            type="submit"
                            disabled={
                                !isValidUsername || !isValidPassword || !isValidConfirmPassword
                            }
                        >
                            Sign Up
                        </button>
                        Already registered?
                        <br />
                        <Link to="/login">Sign In</Link>
                    </form>
                </div>
            )}
        </section>
    );
}

export default Signup;
