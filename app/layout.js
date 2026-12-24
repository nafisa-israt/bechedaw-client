import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Assistant from "@/components/Assistant";

export const metadata = { title: "Bechedaw.com" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Toaster />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Assistant />
      </body>
    </html>
  );
}