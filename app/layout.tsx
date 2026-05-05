import type { Metadata } from "next";
import { Antonio, Poppins } from "next/font/google";
import "./globals.css";
import Loader from "./components/Loader";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["100", "400", "500", "600", "700"],
  variable: "--font-antonio",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Frontrunners",
  description: "A generation walking in faith and Holy Spirit power advancing God's Kingdom.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${antonio.variable} ${poppins.variable} h-full antialiased overflow-x-hidden`}
    >
      <body className="min-h-full flex flex-col">
        <Loader />
        {children}
      </body>
    </html>
  );
}
