import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/shared/header";

// подключение шрифта
const nunito = Nunito({
  subsets: ["cyrillic"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700", "800", "900"],
});

// для сео
export const metadata: Metadata = {
  title: "Pizza - доставка пиццы",
  description: "Заказ и доставка пиццы в Москве и МО",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={nunito.variable}>
        {/* <Header /> */}
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
