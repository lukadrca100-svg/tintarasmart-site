import type { Metadata } from "next";
import { StepForm } from "@/components/demo/StepForm";
import { DemoLanding } from "@/components/demo/DemoLanding";

/**
 * Landing page for ads: one message, one action (book a free in-home demo).
 * The VSL lives at /public/media/vsl.mp4 (+ vsl-poster.jpg); replace those files to update it.
 */
export const metadata: Metadata = {
  title: "Free Smart Film Price Call",
  description:
    "Book a free 10-minute call and get a clear price for smart film on your windows. Homes and businesses in the Chicago area.",
};

export default function DemoPage() {
  return <DemoLanding form={<StepForm />} />;
}
