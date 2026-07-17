import React from "react";
import Home2Page from "./(homes)/home-2/page";
import { Metadata } from "next";
export const metadata: Metadata = {
  title:
    "Preview || Blayden - Personal Portfolio & Resume React Nextjs Template",
  description: "Blayden - Personal Portfolio & Resume React Nextjs Template",
};
export default function page() {
  return (
    <>
      <Home2Page />
    </>
  );
}
