import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact us">
        Whether you want to get involved, collaborate, or support our mission, reach out. We welcome support in any form, from partnerships to mentorship.
      </PageHeader>
      <section className="mx-auto max-w-[1400px] px-4 pb-28 sm:px-8">
        <ContactForm />
      </section>
    </>
  );
}
