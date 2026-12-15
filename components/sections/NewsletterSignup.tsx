import Section from "@/components/ui/Section";
import ConstantContactForm from "@/components/forms/ConstantContactForm";

export default function NewsletterSignup() {
  return (
    <Section id="newsletter" background="cream" padding="md" className="scroll-mt-24">
      <div className="mx-auto max-w-xl overflow-hidden rounded-lg">
        <ConstantContactForm />
      </div>
    </Section>
  );
}
