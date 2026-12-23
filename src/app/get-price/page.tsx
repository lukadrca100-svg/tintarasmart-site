import type { Metadata } from "next";
import { StepForm } from "@/components/demo/StepForm";
import { DemoLanding } from "@/components/demo/DemoLanding";

/** Same landing page, with the form opened on the contact + SMS consent step. */
export const metadata: Metadata = {
  title: "Get Your Smart Film Price",
  description: "Request your smart film price and a free 10-minute call. Homes and businesses in the Chicago area.",
};

export default function GetPricePage() {
  return <DemoLanding form={<StepForm startAtContact />} />;
}
