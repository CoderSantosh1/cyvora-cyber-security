import { Section } from "@/components/ui/Section";
import BookInfoSection from "./BookInfoSection";
import BookFormSection from "./BookFormSection";
import type { BookFormData, BookInfoData } from "@/type/section";

export default function BookAuditPanelSection({ info, form }: { info: BookInfoData; form: BookFormData }) {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <BookInfoSection data={info} />
        <BookFormSection data={form} />
      </div>
    </Section>
  );
}
