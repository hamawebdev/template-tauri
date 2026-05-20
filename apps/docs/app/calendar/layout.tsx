import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "@/features/calendar/ui/sonner";

export const metadata: Metadata = {
  title: "Calendar",
  description:
    "Schedule and manage events across month, week, day, year, and agenda views.",
};

export default function CalendarLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
}
