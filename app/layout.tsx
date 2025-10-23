import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({ 
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Marco & Sara - Where Movement Meets Music",
  description: "Master the art of Bachata with Marco & Sara. Learn musicality, styling, and partnerwork from world-renowned instructors.",
  keywords: "bachata, dance, marco y sara, musicality, styling, partnerwork, online classes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}


