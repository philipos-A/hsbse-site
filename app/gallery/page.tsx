import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { LightboxGrid } from "@/components/gallery/lightbox-grid";

export const metadata: Metadata = { title: "Gallery" };

export default function Gallery() {
  return (
    <>
      <PageHeader title="Gallery">Site visits, socials, study breaks, and banquets. Tap a photo to open it.</PageHeader>
      <section className="mx-auto max-w-[1400px] px-4 pb-28 sm:px-8">
        <LightboxGrid />
      </section>
    </>
  );
}
