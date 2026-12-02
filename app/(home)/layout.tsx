import "../globals.css";
import { SITE_NAME } from "@/lib/site";

export const metadata = { title: SITE_NAME };

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&family=Roboto:wght@400;500;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
