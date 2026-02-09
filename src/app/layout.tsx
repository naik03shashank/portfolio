import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shashank Naik | Backend Engineer & AI Developer",
  description: "Portfolio of Shashank Naik, a Software Engineer specializing in backend systems, AI, and scalable applications.",
  keywords: ["Software Engineer", "Backend Developer", "AI", "Portfolio", "Shashank Naik"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={cn(
          inter.variable,
          robotoMono.variable,
          "min-h-screen bg-background font-sans text-foreground antialiased selection:bg-primary/20 selection:text-primary"
        )}
      >
        <div className="relative flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
