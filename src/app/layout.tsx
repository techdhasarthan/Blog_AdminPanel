import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({ subsets: ["latin"] });

/**
 * Metadata for the application, including title and description.
 */
export const metadata: Metadata = {
  title: "Admin Panel",
  description: "Blog Admin Panel",
};

/**
 * The root layout component for the application.
 *
 * @remarks
 * This component wraps the entire application with the `html` and `body` tags.
 * It also applies the global font (Inter) and provides the Authentication Context
 * via `AuthProvider` to all child components.
 *
 * @param props - The component props.
 * @param props.children - The child components to render within the layout.
 * @returns The root HTML structure of the application.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
            {children}
        </AuthProvider>
      </body>
    </html>
  );
}
