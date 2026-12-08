import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Edunautics — Coming Soon",
  description: "Edunautics. Coming soon. A new chapter. The same curiosity.",
  applicationName: "Edunautics",
  openGraph: {
    title: "Edunautics ...... Coming Soon",
    description: "A new chapter. The same curiosity.",
    siteName: "Edunautics",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
