"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, MoveHorizontal } from "lucide-react";
import { useRef, useState } from "react";

type VillaScene = {
  eyebrow: string;
  title: string;
  place: string;
  description: string;
  details: string[];
  variant: "pool" | "garage" | "garden";
  tone: "emerald" | "terracotta" | "sunny";
};

const scenes: VillaScene[] = [
  {
    eyebrow: "Pilihan untuk santai",
    title: "Villa dengan kolam pribadi",
    place: "Oro-Oro Ombo, Batu",
    description: "Pagi yang dingin, air hangat, dan ruang kumpul yang cukup untuk semua orang.",
    details: ["Kolam pribadi", "4 kamar", "8–12 tamu"],
    variant: "pool",
    tone: "emerald",
  },
  {
    eyebrow: "Nyaman untuk road trip",
    title: "Villa dengan garasi lega",
    place: "Junrejo, Batu",
    description: "Datang beramai-ramai dengan mobil, lalu pulang tanpa perlu berebut tempat parkir.",
    details: ["Garasi 2 mobil", "3 kamar", "Dekat pusat kota"],
    variant: "garage",
    tone: "terracotta",
  },
  {
    eyebrow: "Untuk akhir pekan keluarga",
    title: "Villa di antara kebun apel",
    place: "Bumiaji, Batu",
    description: "Halaman lapang, udara pegunungan, dan sore yang pelan di kaki Arjuno.",
    details: ["Taman luas", "5 kamar", "View gunung"],
    variant: "garden",
    tone: "sunny",
  },
];

function MiniatureVilla({ scene }: { scene: VillaScene }) {
  return (
    <div className={`villa-miniature villa-miniature--${scene.variant} villa-miniature--${scene.tone}`} aria-hidden>
      <div className="miniature-cloud miniature-cloud--one" />
      <div className="miniature-cloud miniature-cloud--two" />
      <div className="miniature-mountain miniature-mountain--back" />
      <div className="miniature-mountain miniature-mountain--front" />
      <div className="miniature-base">
        <div className="miniature-path" />
        <div className="miniature-house">
          <div className="miniature-roof miniature-roof--left" />
          <div className="miniature-roof miniature-roof--right" />
          <div className="miniature-wall miniature-wall--front">
            <span className="miniature-door" />
            <span className="miniature-window miniature-window--one" />
            <span className="miniature-window miniature-window--two" />
          </div>
          <div className="miniature-wall miniature-wall--side">
            <span className="miniature-window miniature-window--three" />
          </div>
        </div>
        <div className="miniature-tree miniature-tree--one"><i /></div>
        <div className="miniature-tree miniature-tree--two"><i /></div>
        <div className="miniature-tree miniature-tree--three"><i /></div>
        {scene.variant === "pool" && <><div className="miniature-pool"><span /></div><div className="miniature-lounger miniature-lounger--one" /><div className="miniature-lounger miniature-lounger--two" /></>}
        {scene.variant === "garage" && <><div className="miniature-garage"><span /><i /></div><div className="miniature-car"><i /></div></>}
        {scene.variant === "garden" && <><div className="miniature-apple-tree miniature-apple-tree--one"><i /><b /><b /></div><div className="miniature-apple-tree miniature-apple-tree--two"><i /><b /></div><div className="miniature-bench" /></>}
      </div>
    </div>
  );
}

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const pointerStart = useRef<number | null>(null);

  function show(next: number) {
    setActive((next + scenes.length) % scenes.length);
  }

  function offsetFor(index: number) {
    let offset = index - active;
    if (offset > 1) offset -= scenes.length;
    if (offset < -1) offset += scenes.length;
    return offset;
  }

  return (
    <section className="hero-3d">
      <div className="hero-3d__glow hero-3d__glow--one" />
      <div className="hero-3d__glow hero-3d__glow--two" />
      <div className="hero-3d__grid" />
      <div className="relative mx-auto grid max-w-7xl gap-5 px-4 pb-8 pt-7 sm:px-6 md:grid-cols-[minmax(0,0.93fr)_minmax(480px,1.07fr)] md:items-center md:gap-6 md:pb-14 md:pt-14">
        <div className="relative z-10 md:pb-7">
          <p className="hero-3d__eyebrow"><span /> Khusus villa Kota Batu · tanpa agen</p>
          <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-[1.07] tracking-[-0.045em] text-ink sm:text-5xl lg:text-[3.8rem]">
            Cari vila yang terasa <span className="text-brand-600">pas untukmu.</span>
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-lg">
            Geser diorama untuk melihat suasana villa yang berbeda, lalu temukan tempat menginapmu langsung dari owner.
          </p>
          <div className="mt-6 md:mt-8">
            <Link href="#cari-villa" className="hero-3d__discover">
              Mulai cari villa <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        <div
          className="hero-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Pilihan suasana villa di Kota Batu"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") show(active - 1);
            if (event.key === "ArrowRight") show(active + 1);
          }}
          onPointerDown={(event) => { pointerStart.current = event.clientX; }}
          onPointerUp={(event) => {
            if (pointerStart.current === null) return;
            const travel = event.clientX - pointerStart.current;
            if (Math.abs(travel) > 42) show(active + (travel < 0 ? 1 : -1));
            pointerStart.current = null;
          }}
          onPointerCancel={() => { pointerStart.current = null; }}
        >
          <div className="hero-carousel__stage">
            {scenes.map((scene, index) => {
              const offset = offsetFor(index);
              return (
                <div
                  key={scene.title}
                  className="hero-carousel__slide"
                  aria-hidden={offset !== 0}
                  style={{
                    "--carousel-x": offset,
                    "--carousel-scale": offset === 0 ? 1 : 0.78,
                    "--carousel-opacity": offset === 0 ? 1 : 0.42,
                    "--carousel-depth": offset === 0 ? 4 : 1,
                  } as React.CSSProperties}
                >
                  <MiniatureVilla scene={scene} />
                </div>
              );
            })}
          </div>

          <div className="hero-carousel__caption">
            <div className="min-w-0">
              <p className="hero-carousel__label">{scenes[active].eyebrow}</p>
              <h2>{scenes[active].title}</h2>
              <p className="hero-carousel__location"><MapPin className="h-3.5 w-3.5" aria-hidden /> {scenes[active].place}</p>
            </div>
            <div className="hero-carousel__arrows">
              <button type="button" onClick={() => show(active - 1)} aria-label="Villa sebelumnya"><ArrowLeft className="h-4 w-4" /></button>
              <button type="button" onClick={() => show(active + 1)} aria-label="Villa berikutnya"><ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="hero-carousel__details">
            <p>{scenes[active].description}</p>
            <ul aria-label={`Fasilitas ${scenes[active].title}`}>
              {scenes[active].details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </div>
          <div className="hero-carousel__footer">
            <div className="hero-carousel__dots" role="tablist" aria-label="Pilih suasana villa">
              {scenes.map((scene, index) => (
                <button key={scene.title} type="button" role="tab" aria-selected={active === index} aria-label={`Lihat ${scene.title}`} onClick={() => show(index)} className={active === index ? "is-active" : ""} />
              ))}
            </div>
            <span><MoveHorizontal className="h-4 w-4" aria-hidden /> Geser untuk menjelajah</span>
          </div>
        </div>
      </div>
    </section>
  );
}
