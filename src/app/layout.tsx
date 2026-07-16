import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AR & Cash Flow Analytics | Rodrigo Pinheiro Berto",
  description:
    "Dashboard de contas a receber, DSO e cash flow — projeto de portfólio de Analista de Datos.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
