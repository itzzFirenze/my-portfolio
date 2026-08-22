import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ScrollTrace from "@/components/ScrollTrace";

export const metadata: Metadata = {
   title: "Joel Antony | Full Stack Developer",
   description:
      "Personal portfolio of Joel Antony – Full Stack Developer, MCA Graduate. Building modern web applications with MERN stack, AI & Blockchain.",
   keywords: ["Joel Antony", "Full Stack Developer", "MERN", "Next.js", "Portfolio", "MCA"],
   openGraph: {
      title: "Joel Antony | Full Stack Developer",
      description: "Full Stack Developer specializing in MERN, AI & Blockchain systems.",
      type: "website",
   },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
   return (
      <html lang="en" className="dark" suppressHydrationWarning>
         <head>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link
               href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
               rel="stylesheet"
            />
         </head>
         <body className="antialiased noise-overlay" suppressHydrationWarning>
            <CustomCursor />
            <ScrollTrace />
            {children}
         </body>
      </html>
   );
}