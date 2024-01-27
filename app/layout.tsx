import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "./providers";
import { ColorModeScript } from "@chakra-ui/react";
import theme from "@/lib/themecomponents";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kaustubh Deshpande",
  description:
    "Kaustubh Deshpande Portfolio website built in Next and hosted on Vercel",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      style={{ colorScheme: "dark" }}
      className="dark"
    >
      <body className={inter.className}>
        <ColorModeScript initialColorMode={theme.config.initialColorMode} />

        <Providers>
          {children}
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
