import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TraumaMaster — Maîtrise la traumatologie",
  description:
    "Entraîne-toi avec des cas cliniques interactifs, des radiographies commentées, des QCM corrigés et des conduites à tenir structurées.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-ink text-paper font-sans">
        {children}
      </body>
    </html>
  );
}
