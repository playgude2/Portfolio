import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "../styles/themes.css";
import VscodeLayout from "@/components/vscode/Layout";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata = {
  title: "Pranav Laygude | Full-Stack Developer",
  description:
    "Full-Stack & Backend Developer with 4+ years of experience building AI-driven, scalable systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'github-dark';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={jetbrainsMono.variable}>
        <VscodeLayout>{children}</VscodeLayout>
      </body>
    </html>
  );
}
