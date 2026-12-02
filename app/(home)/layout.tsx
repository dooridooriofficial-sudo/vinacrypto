import "../globals.css";

export const metadata = { title: "Crypto Offers" };

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
