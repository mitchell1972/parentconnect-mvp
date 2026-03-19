import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
export const metadata: Metadata = { title: "ParentConnect — Community for Families", description: "Organize playdates, connect with local families, join parent groups, and share resources." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (<html lang="en"><body className="antialiased"><Sidebar /><main className="md:ml-64 min-h-screen pb-20 md:pb-0">{children}</main></body></html>);
}
