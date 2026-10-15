import { Hero } from "@/components/home/hero";
import { SponsorWall } from "@/components/home/sponsor-wall";
import { Programs } from "@/components/home/programs";
import { Mission } from "@/components/home/mission";
import { BoardStrip } from "@/components/home/board-strip";
import { GalleryBento } from "@/components/home/gallery-bento";
import { GetInvolved } from "@/components/home/get-involved";

export default function Home() {
  return (
    <>
      <Hero />
      <SponsorWall />
      <Programs />
      <Mission />
      <BoardStrip />
      <GalleryBento />
      <GetInvolved />
    </>
  );
}
