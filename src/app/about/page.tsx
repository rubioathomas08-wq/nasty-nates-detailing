import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Nate — Nasty Nate's Detailing | Murfreesboro, TN",
  description:
    "Meet Nate, founder of Nasty Nate's Detailing. Local, hand-detailed auto care in Murfreesboro, TN. Built on hard work, honest pricing, and obsessive attention to detail.",
};

export default function AboutPage() {
  return <AboutContent />;
}
