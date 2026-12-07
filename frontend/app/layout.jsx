import { Source_Sans_3, Source_Serif_4, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import RootProvider from "../Providers/Provider";
import { Toaster } from "sonner";

// Body and interface text: Source Sans 3, clear and calm at small sizes.
const sans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

// Headings: Source Serif 4, a book-like face that suits an education site.
const serif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

// Bangla text in the guides falls back to Hind Siliguri.
const bangla = Hind_Siliguri({
  variable: "--font-bangla",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "IELTS-MILL",
  description: "IELTS preparation by Macron Worldwide Narsingdi",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${bangla.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <RootProvider>
          {children}
          <Toaster position="top-center" richColors />
        </RootProvider>
      </body>
    </html>
  );
}
