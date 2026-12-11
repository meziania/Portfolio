import type { Metadata } from "next";
import AboutContent from "../about/AboutContent";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return <AboutContent />;
}
