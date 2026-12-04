import type { Metadata } from "next";
import { contact } from "@/data/site";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import ContactInfo from "@/components/sections/ContactInfo";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get a quote from EIC, private label jeans manufacturer in Esenler, Istanbul. Phone, WhatsApp and email.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact us"
        text="Tell us about your project and we'll get back to you with a quote."
      />

      <Section>
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ContactInfo />
          </div>
        </div>
      </Section>

      <iframe
        title="EIC factory location on map"
        src={contact.mapEmbed}
        className="block h-96 w-full border-0 grayscale"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </>
  );
}
