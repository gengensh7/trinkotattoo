import Image from "next/image";
import { getTranslations } from "next-intl/server";

const reviews = [
  { image: "reviews-1.webp", nameKey: "text01", quoteKey: "text02" },
  { image: "reviews-2.webp", nameKey: "text03", quoteKey: "text04" },
  { image: "reviews-3.webp", nameKey: "text05", quoteKey: "text06" },
  { image: "reviews-4.webp", nameKey: "text07", quoteKey: "text08" },
] as const;

export async function Reviews() {
  const t = await getTranslations("reviews");

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-stone-50 py-16 text-neutral-900 md:py-24"
    >
      <div className="container">
        <div className="mb-10 md:mb-14">
          <h2
            id="reviews-heading"
            className="text-2xl font-semibold leading-tight md:text-3xl lg:text-4xl"
          >
            {t("heading01")}
          </h2>
        </div>

        <div className="grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {reviews.map(({ image, nameKey, quoteKey }) => (
            <figure
              key={image}
              className="flex h-full min-w-0 flex-col overflow-hidden rounded-card-mobile border border-neutral-200/80 bg-white shadow-sm sm:rounded-card"
            >
              <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-stone-100">
                <Image
                  src={`/img/${image}`}
                  alt={t("imageAlt", { name: t(nameKey) })}
                  fill
                  sizes="(min-width: 1536px) 360px, (min-width: 1280px) 296px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-1 flex-col gap-3 border-t border-neutral-100 p-6">
                <p className="text-base font-semibold wrap-break-word">
                  {t(nameKey)}
                </p>
                <blockquote className="text-base leading-7 text-neutral-600 wrap-break-word">
                  <p>{t(quoteKey)}</p>
                </blockquote>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
