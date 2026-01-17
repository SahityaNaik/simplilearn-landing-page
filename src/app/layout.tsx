import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Skills That Matter Next",
  description: "Simplilearn Event - Preparing Your Workforce & Leaders for the AI Era",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,300,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-satoshi antialiased text-gray-900 bg-white">
        {children}
      </body>
    </html>
  );
}
