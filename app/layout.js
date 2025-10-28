import { Inter } from "next/font/google";
import "./globals.css";
import MainNav from "@/components/appLayout/MainNav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Better auth",
  description: "Better Auth - Learn authentication by creating a next app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <nav>
          <MainNav />
        </nav>
        <main className="container mx-auto mt-3">{children}</main>
      </body>
    </html>
  );
}
