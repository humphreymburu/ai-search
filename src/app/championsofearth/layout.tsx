import React from "react";
import "@unep/styles/globals.css";
import ChampionsOfEarthNav from "./components/nav";

export default function CLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <ChampionsOfEarthNav />
        {children}
      </body>
    </html>
  );
}
