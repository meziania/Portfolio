import type { Metadata } from "next";
import CaseStudyView from "@/components/CaseStudyView";

export const metadata: Metadata = { title: "Food Group Trading" };

export default function FoodGroupTradingPage() {
  return <CaseStudyView slug="food-group-trading" />;
}
