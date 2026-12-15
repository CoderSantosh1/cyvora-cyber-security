import type { Metadata } from "next";
import data from "@/data/data.json";
import NotFoundSection from "@/components/sections/NotFound/NotFoundSection";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <main><NotFoundSection data={data.categories.Cybersecurity.sections.NotFound.variants.CyvoraNotFound1} /></main>;
}
