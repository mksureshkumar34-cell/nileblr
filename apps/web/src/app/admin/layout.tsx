import type { Metadata } from "next";
import "./admin.css";
import AdminShell from "./_components/AdminShell";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | NILE Admin" },
  robots: { index: false, follow: false }
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
