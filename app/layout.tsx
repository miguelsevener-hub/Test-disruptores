import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Test Disruptores Endocrinos | Medicina de Salón",
  description: "Descubre el nivel de exposición de tu familia a disruptores endocrinos con nuestro test científico personalizado.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
