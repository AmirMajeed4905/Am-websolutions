import type { Metadata } from "next";
import "./globals.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


export const metadata: Metadata = {
  title: "AM webSolutions - Modern Web Development Services",
  description: "AM webSolutions offers modern, responsive, and colorful web development services using Next.js and Tailwind CSS. We create stunning websites, mobile apps, and UI/UX designs with animations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
         <html lang="en">
      <body>
        {/* Offset for fixed navbar */}
        <Navbar />  
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
