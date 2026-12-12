import { Section } from "@/components/ui/Section";
import ContactInfoSection from "./ContactInfoSection";
import ContactFormSection from "./ContactFormSection";
import type { ContactFormData, ContactInfoData } from "@/type/section";

export default function ContactPanelSection({ info, form }: { info: ContactInfoData; form: ContactFormData }) {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <ContactInfoSection data={info} />
        <ContactFormSection data={form} />
      </div>
    </Section>
  );
}
