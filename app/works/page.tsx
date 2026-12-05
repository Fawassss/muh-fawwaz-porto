import type { Metadata } from "next";
import WorksCatalog from "@/components/sections/works/WorksCatalog";

export const metadata: Metadata = {
  title: "Selected Works & Index",
  description:
    "Archive of web experiences, digital products, UI/UX design systems, and mobile applications designed and built by Muh Fawwaz.",
  alternates: {
    canonical: "/works",
  },
  openGraph: {
    title: "Selected Works & Index | Muh Fawwaz",
    description:
      "Archive of web experiences, digital products, UI/UX design systems, and mobile applications by Muh Fawwaz.",
    url: "/works",
  },
};

export default function WorksPage() {
  return <WorksCatalog />;
}
