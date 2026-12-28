import type { Metadata } from "next";
import { QuickForm } from "@/components/demo/QuickForm";
import { DemoLanding } from "@/components/demo/DemoLanding";

/** Same landing page, with a one-screen price form (all fields and SMS consent boxes visible at once). */
export const metadata: Metadata = {
  title: "Get Your Smart Film Price",
  description: "Request your smart film price and a free 10-minute call. Homes and businesses in the Chicago area.",
};

export default function GetPricePage() {
  return <DemoLanding form={<QuickForm />} />;
}
