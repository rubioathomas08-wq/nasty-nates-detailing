import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "Services & Pricing — Nasty Nate's Detailing | Murfreesboro, TN",
  description:
    "Auto detailing services in Murfreesboro, TN. Exterior detail, interior deep clean, full detail packages, ceramic coating, and headlight restoration. Transparent pricing.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
