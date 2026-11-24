import React from "react";

import styles from "./LoginPage.module.css";
import LoginForm from "./LoginForm";
import { useAuth } from "../../features/auth/AuthProvider";

function LoginPage({ login }) {
    const { auth } = useAuth();

    return (
        <section className={!auth ? styles.overlay : styles.center}>
            <LoginForm login={login} />
        </section>
    );
}

export default LoginPage;
