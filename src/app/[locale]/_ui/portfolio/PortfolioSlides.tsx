import Image from "next/image";

export function PortfolioSlides({ t }: { t: (key: string) => string }) {
  return (
    <>
      {Array.from({ length: 20 }, (_, index) => (
        <div
          key={index}
          className="swiper-slide w-[80%]! sm:w-[56%]! lg:w-[38%]!"
        >
          <div className="relative aspect-4/5 overflow-hidden rounded-card-mobile border border-white/10 bg-neutral-800 shadow-xl sm:rounded-card">
            <Image
              sizes="(min-width: 1536px) 580px, (min-width: 1024px) 38vw, (min-width: 640px) 56vw, 80vw"
              className="object-cover"
              src={`/img/portfolio-${index + 1}.webp`}
              alt={t(`imageAlt${String(index + 1).padStart(2, "0")}`)}
              loading="lazy"
              fill
            />
          </div>
        </div>
      ))}
    </>
  );
}
