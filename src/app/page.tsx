import Image from "next/image";
import BottomNav from "@/components/layout/BottomNav/page";

export default function Home() {
  return (
    <div >
      <section className="hero-section">
        <Image
         src="/icon512_maskable.png"
         alt="Hero-Image of TrashCan"
         width={500}
         height={500}
        >

        </Image>
      </section>
    </div>
  );
}
