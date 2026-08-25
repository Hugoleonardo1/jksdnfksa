import type { Metadata } from "next";
import "./globals.css";
import NavBar from "./components/NavBar";

export const metadata: Metadata = {
  title: "Veículos Hugo Hub",
  description: "Compra e venda de veículos",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <NavBar />
        {children}
        </body>
    </html>
  );
}
