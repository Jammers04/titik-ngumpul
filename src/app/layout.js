import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";


const logoFont = Cormorant_Garamond({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});


export const metadata = {
  title: "Titik Ngumpul | Café in Tawau, Sabah",

  description:
    "Experience great coffee, delicious food, and a cozy atmosphere at Titik Ngumpul in Tawau, Sabah.",

  keywords: [
    "Titik Ngumpul",
    "Cafe Tawau",
    "Coffee Tawau",
    "Best Cafe Tawau",
    "Coffee Shop Sabah"
  ],
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body
        className={`${logoFont.variable} ${inter.variable}`}
      >

        {children}

      </body>

    </html>
  );
}
