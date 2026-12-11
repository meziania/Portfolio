import type { Metadata } from "next";
import CaseStudyView from "@/components/CaseStudyView";

export const metadata: Metadata = { title: "FidApp" };

export default function FidAppPage() {
  return <CaseStudyView slug="fidapp" />;
}
