import type { Metadata } from "next";
import CaseStudyView from "@/components/CaseStudyView";

export const metadata: Metadata = { title: "Moqawil" };

export default function MoqawilPage() {
  return <CaseStudyView slug="moqawil" />;
}
