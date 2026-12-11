import type { Metadata } from "next";
import "./globals.css";
import { WebsiteAnalytics } from "../components/WebsiteAnalytics";

export const metadata: Metadata = {
  title: "Ragwar Tech & Consulting | Software Assurance & AI Engineering",
  description:
    "Software assurance, AI engineering, data analytics and governance consulting. " +
    "Build with purpose. Verify with evidence. Govern with integrity."
};

export default function Layout(
  { children }: Readonly<{ children: React.ReactNode }>
) {
  return <html lang="en"><body>{children}<WebsiteAnalytics /></body></html>;
}
