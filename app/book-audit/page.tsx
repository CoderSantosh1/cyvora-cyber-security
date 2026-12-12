import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import BookAuditPanelSection from "@/components/sections/Book/BookAuditPanelSection";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Book a Free Risk Audit" };

export default function BookAudit() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraBookAuditPageBanner1} />
      <BookAuditPanelSection info={sections.BookInfo.variants.CyvoraBookInfo1} form={sections.BookForm.variants.CyvoraBookForm1} />
    </main>
  );
}
