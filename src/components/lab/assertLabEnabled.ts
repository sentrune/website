import { notFound } from "next/navigation";

export function assertLabEnabled() {
  if (process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_DESIGN_LAB !== "1") {
    notFound();
  }
}
