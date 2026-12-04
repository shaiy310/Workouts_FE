import React from "react";

import styles from "./Profile.module.css";
import { useAuth } from "@/features/auth/AuthProvider";
import PageHeader from "../Shared/PageHeader";
import FormInput from "../Auth/FormInput";
import { getResponseMessage, getUserProfile, saveUserProfile } from "@/services/api";
import KineticTextLoader from "../ui/kinetic-text-loader";
import { cn } from "@/lib/utils";

function ProfilePage() {
    const {auth} = useAuth();
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<string>("");

    const [profileData, setProfileData] = React.useState<any>(null);

    const [email, setEmail] = React.useState<string>("");
    const [firstName, setFirstName] = React.useState<string>("");
    const [lastName, setLastName] = React.useState<string>("");

    React.useEffect(() => {
        const loadProfile = async () => {
            setError("");
            setLoading(true);

            if (!auth) {
                setError("User not authenticated");
                setLoading(false);
                return;
            }

            try {
                const res = await getUserProfile(auth.jwt);
                setProfileData(res);
                setFirstName(res.data.firstName || '');
                setLastName(res.data.lastName || '');
                setEmail(res.data.email || '');
            } catch (error) {
                setError(getResponseMessage(error));
            } finally {
                setLoading(false);
            }
        }

        loadProfile();

    }, [auth]);
    
    const handleSave = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (!auth) {
            setError("User not authenticated");
            setLoading(false);
            return;
        }

        try {
            const data = {
                username: profileData?.username,
                email,
                firstName,
                lastName,
            }
            const res = await saveUserProfile(data, auth.jwt);
            setProfileData(res.data);
        } catch (error) {
            setError(getResponseMessage(error));
        } finally {
            setLoading(false);
        }
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <section className={styles.profile}>
            <PageHeader
                title="Workout Library"
                eyebrow="Workout Builder"
            />
            {loading && 
                <div className="center">
                    <KineticTextLoader />
                </div>
            }
            {profileData && (
                <section className={styles.meta}>
                    <b>Username:</b> {profileData.username}
                    <b>Role:</b> {profileData.role}
                </section>
            )}
            <form onSubmit={handleSave} className={cn("card", "center", styles.form)}>
                <FormInput 
                    id="email" 
                    label="Email" 
                    value={email ?? ""}
                    onChangeHandler={(e) => setEmail(e.target.value)}
                />

                <FormInput 
                    id="firstName" 
                    label="First name" 
                    value={firstName ?? ""}
                    onChangeHandler={(e) => setFirstName(e.target.value)}
                />

                <FormInput 
                    id="lastName" 
                    label="Last name" 
                    value={lastName ?? ""}
                    onChangeHandler={(e) => setLastName(e.target.value)}
                />

                <button type="submit">Save</button>
            </form>
            
        </section>
    );
}

export default ProfilePage;