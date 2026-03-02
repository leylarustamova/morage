"use client";

import { Poppins } from "next/font/google";
import "@/ui/theme/globals.scss";

import Header from "../layout/Header/Header";
import Sidebar from "../layout/Sidebar/Sidebar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-main",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az" className={poppins.className}>
      <body>
        <Sidebar />
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
          <Header />
          <main style={{ flex: 1, background: "#f3f4f6", padding: "24px" }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}