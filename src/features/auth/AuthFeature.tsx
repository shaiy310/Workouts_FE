import React from "react";

import LoginPage from "../../components/Auth/LoginPage";
import { useAuth } from "./AuthProvider";
import Signup from "../../components/Auth/Signup";

export function AuthFeature({ form }: { form: string }) {
    const { login } = useAuth();

    if (form === "signup") {
        return <Signup />;
    } else if (form === "login") {
        return <LoginPage login={login} />;
    } else {
        return "";
    }
}
