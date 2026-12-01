import React from "react";

import styles from "./LoginPage.module.css";
import LoginForm from "./LoginForm";
import { useAuth } from "../../features/auth/AuthProvider";

function LoginPage({ login }: { login: (username: string, password: string) => Promise<void> }) {
    const { auth } = useAuth();

    return (
        <section className={!auth ? styles.overlay : "center"}>
            <LoginForm login={login} />
        </section>
    );
}

export default LoginPage;
