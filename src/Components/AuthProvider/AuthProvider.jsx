import ClientProvider from "@/app/ClientProvider";
import authorizUser from "@/utils/authorizUser";

export default async function AuthProvider({ children }) {
    const userData = await authorizUser();
    return <ClientProvider userData={userData}>{children}</ClientProvider>;
}