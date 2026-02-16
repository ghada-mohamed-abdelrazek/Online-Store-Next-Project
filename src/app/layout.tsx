import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import QueryProvider from "@/providers/QueryProvider";

const playfairDisplay = Playfair_Display({
    subsets: ["latin"],
    weight: ["400","700",],
});

export const metadata: Metadata = {
    title: "OnLine Store",
};

export default function RootLayout({
    children,
    }: {
    children: React.ReactNode;
    }) {
    return (
        <html lang="en" >
        <body className={`${playfairDisplay.className} `}>
            <QueryProvider>
            <Navigation />
            <div className="flex-1 px-8 py-12">
            <main className="max-w-7xl mx-auto">
                {children}
            </main>
            </div>
            <Footer/>
            </QueryProvider>
                
        </body>
        </html>
    );
}
