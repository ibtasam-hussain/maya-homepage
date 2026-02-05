import "./globals.css";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";
import Spineer from "../components/homepage/StartupLoader";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-poppins",
});

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <Spineer /> {/* overlay only */}
        {children}
      </body>
    </html>
  );
}
