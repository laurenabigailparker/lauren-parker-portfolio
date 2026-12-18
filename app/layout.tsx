import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lauren Parker | Full-Stack Software Developer",
  description: "Production LMS engineering, full-stack SaaS applications, and interactive technical case studies by Lauren Parker.",
  openGraph: {
    title: "Lauren Parker | Full-Stack Software Developer",
    description: "Explore production software contributions, full-stack products, and interactive engineering demonstrations.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Lauren Parker | Full-Stack Software Developer",
  },
  icons: {
    icon: "/portfolio/favicon.png",
    apple: "/portfolio/favicon.png",
  },
};

export const viewport: Viewport = { themeColor: "#181418" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(() => {
          let theme;
          try { theme = localStorage.getItem("portfolio-theme"); } catch {}
          if (theme !== "light" && theme !== "dark") {
            theme = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
          }
          document.documentElement.dataset.theme = theme;
        })();` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
