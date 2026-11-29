import type { Metadata } from "next";
import { RateForm } from "./RateForm";

// Nothing on the site links here, and search engines are asked not to list it.
export const metadata: Metadata = {
  title: "Rate us",
  robots: { index: false, follow: false },
};

export default function RatePage() {
  return <RateForm />;
}
