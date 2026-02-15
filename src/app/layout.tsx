import type { Metadata } from "next";
import { Inter, Playfair_Display, Dancing_Script } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
});
const dancing = Dancing_Script({
    subsets: ["latin"],
    variable: "--font-dancing",
});

export const metadata: Metadata = {
    title: "💕 Joyeuse Saint-Valentin",
    description: "Un message d'amour pour toi",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fr">
            <body
                className={`${inter.variable} ${playfair.variable} ${dancing.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
