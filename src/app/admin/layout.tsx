import { AuthProvider } from "@/components/AuthProvider";

export const metadata = {
  title: "Admin | Maa Gayatri Hospital",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-50">{children}</div>
    </AuthProvider>
  );
}
