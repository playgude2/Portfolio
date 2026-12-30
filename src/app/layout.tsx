import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "../styles/themes.css";
import VscodeLayout from "@/components/vscode/Layout";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const title = "Pranav Laygude | Digital Identity Backend Engineer";
const description =
  "Backend engineer building digital identity and verifiable credential systems with TypeScript and NestJS. Contributor to Credo and OpenWallet Foundation Labs.";

export const metadata = {
  title,
  description,
  openGraph: { title, description },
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
