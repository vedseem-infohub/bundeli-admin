import AdminLoginPage from "@/components/auth/AdminLoginPage";
import { AdminProvider } from "@/context/AdminContext";

export const metadata = {
  title: "Atelier Admin Sign In | Bundelikalavritt",
  description: "Strict curatorial authentication for Bundelikalavritt administrators.",
};

export default function LoginPage() {
  return (
    <AdminProvider>
      <AdminLoginPage />
    </AdminProvider>
  );
}
