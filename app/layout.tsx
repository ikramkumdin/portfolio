import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ekram@devops — profile",
  description: "DevOps Engineer · Cloud, Kubernetes, IaC, CI/CD. Terminal-style portfolio.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
