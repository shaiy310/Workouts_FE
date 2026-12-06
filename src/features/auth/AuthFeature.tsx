import React from "react";

import { useAuth } from "./AuthProvider";
import AuthForm from "@/components/Auth/AuthForm";

export function AuthFeature() {
    const { auth, login } = useAuth();

    return <AuthForm />;
}
