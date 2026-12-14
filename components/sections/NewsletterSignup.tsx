import Section from "@/components/ui/Section";
import ConstantContactForm from "@/components/forms/ConstantContactForm";

export default function NewsletterSignup() {
  return (
    <Section id="newsletter" background="cream" padding="md">
      <div className="mx-auto max-w-xl overflow-hidden rounded-lg">
        <ConstantContactForm />
      </div>
    </Section>
  );
}
