import React from "react";
import { CookieBanner } from "./CookieBanner";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <CookieBanner />
    </>
  );
}

export default Layout;
