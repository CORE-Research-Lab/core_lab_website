import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar/Navbar";
import Footer from "@/Components/Footer/Footer";
import HolidayGreeting from "@/Components/Holiday/HolidayGreeting";
import { holiday } from "@/data/holiday";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  // Lets Next turn image paths into the absolute URLs link previews need.
  metadataBase: new URL("https://computationalresearch.ca"),
  title: {
    default: "CORE Lab",
    template: "%s | CORE Lab",
  },
  description: "Computing education research at the University of Toronto and partner institutions.",
  // Every page shares the CORE Lab logo (app/opengraph-image.jsx), so a link
  // preview looks the same wherever it points.
  openGraph: {
    siteName: "CORE Lab",
    type: "website",
  },
  twitter: {
    card: "summary",
  },
};

export const viewport = {
  themeColor: "#0b3a72",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} flex min-h-screen flex-col bg-white text-slate-900 antialiased`}
      >
        <a
          href="#main"
          className="sr-only rounded-lg bg-brand px-4 py-2 font-medium text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to content
        </a>
        {holiday.enabled && <HolidayGreeting />}
        <Navbar />
        {/* grow keeps the footer at the bottom on short pages such as 404 */}
        <main id="main" className="grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
