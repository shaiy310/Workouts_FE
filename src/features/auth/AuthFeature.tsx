import React from "react";

import { useAuth } from "./AuthProvider";
import Signup from "../../components/Auth/Signup";
import LoginForm from "@/components/Auth/LoginForm";

export function AuthFeature({ form }: { form: string }) {
    const { auth, login } = useAuth();

    if (form === "signup") {
        return <Signup/>;
    } else if (form === "login") {
        return <LoginForm login={login} customClassName={!auth ? "overlay" : "center"}/>;
    } else {
        return "";
    }
}
