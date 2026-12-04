import React from "react";

import styles from "./Auth.module.css";

import { createUser } from "../../services/api";
import { Link, useNavigate } from "react-router-dom";
import { getResponseMessage } from "../../services/api";
import FormInput from "./FormInput";
import { cn } from "@/lib/utils";

const USER_REGEX = /^[A-z][A-z0-9-_]{3,23}$/;

function Signup() {
    const navigate = useNavigate();
    const userInput = React.useRef<HTMLInputElement>(null);
    const errRef = React.useRef<HTMLParagraphElement>(null);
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
        setIsValidConfirmPassword(Boolean(password) && confirmPassword === password);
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
            errRef.current?.focus();
        }
    };

    if (success) {
        navigate("/login");
    }

    return (
        <form className={cn("center", styles.card)} onSubmit={handleSubmit}>
            <h2 className={styles.title}>Sign Up</h2>
            <p className={styles.meta}>join us</p>

            <FormInput
                id="signup-username"
                label="Username"
                inputRef={userInput}
                value={username}
                isValid={isValidUsername}
                isFocused={isUsernameFocused}
                onChangeHandler={(e) => setUsername(e.target.value)}
                onFocusHandler={() => setIsUsernameFocused(true)}
                onBlurHandler={() => setIsUsernameFocused(false)}
                showIcons
                hint={<>TODO: instructions for useername</>}
                required
            />
            <FormInput
                id="signup-password"
                label="Password"
                type="password"
                value={password}
                isValid={isValidPassword}
                isFocused={isPasswordFocused}
                onChangeHandler={(e) => setPassword(e.target.value)}
                onFocusHandler={() => setIsPasswordFocused(true)}
                onBlurHandler={() => setIsPasswordFocused(false)}
                showIcons
                hint={<>TODO: instructions for password</>}
                required
            />
            
            <FormInput
                id="signup-confirm-password"
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                isValid={isValidConfirmPassword}
                onChangeHandler={(e) => setConfirmPassword(e.target.value)}
                showIcons
                hint={<>TODO: instructions for confirm password</>}
                required
            />
            <button
                type="submit"
                disabled={
                    !isValidUsername || !isValidPassword || !isValidConfirmPassword
                }
            >
                Sign Up
            </button>
            {errorMessage && (
                <p ref={errRef} className={styles.errmsg}>
                    {errorMessage}
                </p>
            )}
            <small>
                Already registered? <Link to="/login">Sign In</Link>
            </small>
        </form>
    );
}

export default Signup;
