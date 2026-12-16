import type { Metadata } from "next";
import { DemoForm } from "@/components/demo/DemoForm";
import { DemoLanding } from "@/components/demo/DemoLanding";
import { ScrollToBook } from "@/components/demo/ScrollToBook";

/** Short link for Reels and bios: same page as /demo, opens at the booking form. */
export const metadata: Metadata = {
  title: "Free Smart Film Price Call",
  description:
    "Book a free 10-minute call and get a clear price for smart film on your windows. Homes and businesses in the Chicago area.",
  alternates: { canonical: "/demo" },
};

export default function EstimatePage() {
  return (
    <>
      <ScrollToBook />
      <DemoLanding form={<DemoForm />} />
    </>
  );
}
