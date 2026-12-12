import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "./lab.css";

export const metadata: Metadata = {
  title: "Design lab — Sentrune",
  robots: { index: false, follow: false, nocache: true },
};

export default function DesignLabLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_DESIGN_LAB !== "1") {
    notFound();
  }
  return <div data-lab-root>{children}</div>;
}
