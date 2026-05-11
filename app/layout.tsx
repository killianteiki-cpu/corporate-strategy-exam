import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Documento2 - Word",
  description: "Editor estilo Microsoft Word con tutor IA integrado.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
