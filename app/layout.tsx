import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";

const nav = [
  ["/", "Dashboard"],
  ["/technicians", "Technicians"],
  ["/companies", "Companies"],
  ["/jobs", "Jobs & Equipment"],
  ["/recovery", "Recovery"],
  ["/materials", "Materials"],
  ["/audit", "Audit"],
  ["/cylinders", "Cylinders"],
  ["/esg", "ESG"],
  ["/buy-sell", "Buy / Sell"],
  ["/workbook", "Workbook Schema"]
];

export const metadata = { title: "FACE Platform" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="layout">
          <aside className="sidebar">
            <h1>FACE Platform</h1>
            <p>Federal Accountability & Compliance Exchange</p>
            <nav>{nav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
          </aside>
          <main className="content">{children}</main>
        </div>
      </body>
    </html>
  );
}
