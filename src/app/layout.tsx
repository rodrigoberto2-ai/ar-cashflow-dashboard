import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AR & Cash Flow Analytics | Rodrigo Pinheiro Berto",
  description:
    "Dashboard de cuentas por cobrar, DSO y cash flow — proyecto de portfolio de Analista de Datos.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
