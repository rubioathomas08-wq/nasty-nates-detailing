import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Book a Detail — Nasty Nate's Detailing | Murfreesboro, TN",
  description:
    "Book your auto detail with Nasty Nate's in Murfreesboro, TN. Mobile or in-shop service. Free quotes, fast confirmations, no pressure.",
};

export default function ContactPage() {
  return <ContactContent />;
}
