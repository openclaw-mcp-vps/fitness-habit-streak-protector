import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fitness Habit Streak Protector",
  description: "Prevent fitness streak breaks with smart scheduling"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2d1dc2c5-43b5-45ab-9f13-673fef4c9ac9"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
