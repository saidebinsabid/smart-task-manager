import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Smart Task Manager",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
