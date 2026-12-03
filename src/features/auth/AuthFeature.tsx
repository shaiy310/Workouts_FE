import React from "react";

import { useAuth } from "./AuthProvider";
import Signup from "../../components/Auth/Signup";
import LoginForm from "@/components/Auth/LoginForm";

export function AuthFeature({ form }: { form: string }) {
    const { auth, login } = useAuth();

    if (form === "signup") {
        return <Signup />;
    } else if (form === "login") {
        return (
            <section className={!auth ? "overlay" : "center"}>
                <LoginForm login={login} />
            </section>
        );
    } else {
        return "";
    }
}
