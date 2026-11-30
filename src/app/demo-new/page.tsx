import type { Metadata } from "next";
import { DemoForm } from "@/components/demo/DemoForm";
import { DemoLanding } from "@/components/demo/DemoLanding";

/**
 * Landing page for ads: one message, one action (book a free in-home demo).
 * The VSL lives at /public/media/vsl.mp4 (+ vsl-poster.jpg); replace those files to update it.
 */
export const metadata: Metadata = {
  robots: { index: false },
  title: "Free In-Home Smart Film Demo",
  description:
    "See smart film switch from clear to private on your own glass. Free in-home demo for homes and businesses in the Chicago area.",
};

export default function DemoNewPage() {
  return <DemoLanding form={<DemoForm />} />;
}
