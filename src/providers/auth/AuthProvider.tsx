import { type ReactNode, useEffect, useState } from "react";
import { useAuthStore } from "../../stores/authStore.ts";
import userApi from "../../api/user/userApi.ts";

type Props = {
    children: ReactNode;
};

function AuthProvider({ children }: Props) {
    const [initialized, setInitialized] = useState(true);
    const { isLoggedIn, token, logout } = useAuthStore();

    useEffect(() => {
        const checkAuthValidity = async () => {
            if (isLoggedIn && token) {
                try {
                    const result = await userApi.getMe();
                    useAuthStore.setState({ user: result });
                } catch (error) {
                    console.log(error);
                    logout();
                }
            }

            setInitialized(false);
        };
        checkAuthValidity().then(() => {});
    });

    if (initialized) return null;

    return <>{children}</>;
}

export default AuthProvider;
