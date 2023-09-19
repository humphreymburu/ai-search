import React from "react";
import "@unep/styles/globals.css";
import { ChampionsOfEarthFooter } from "./components/footer";
import ChampionsOfEarthNav from "./components/nav";

export default function CLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <ChampionsOfEarthNav />
        <main className="min-h-screen">{children}</main>
        <ChampionsOfEarthFooter />
      </body>
    </html>
  );
}
