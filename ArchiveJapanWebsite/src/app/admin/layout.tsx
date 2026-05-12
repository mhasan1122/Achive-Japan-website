import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Admin | Achieve Japan",
  description: "View contact form submissions",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
