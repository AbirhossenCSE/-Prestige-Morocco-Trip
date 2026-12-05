import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Clock, Mail, MapPin, Navigation, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, inputClass, todayIso } from "@/components/site/form-kit";
import { WhatsAppIcon } from "@/components/site/icons";
import { Lightbox } from "@/components/site/Lightbox";
import { PageHero } from "@/components/site/PageHero";
import { Stepper } from "@/components/site/Stepper";
import { TourCard } from "@/components/site/TourCard";
import { CATEGORY_LABEL, getCategory, getTour, image, TOURS, type Tour } from "@/lib/catalog";
import { SITE, whatsappLink } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tours/$slug")({
  loader: ({ params }) => {
    const tour = getTour(params.slug);
    if (!tour) throw notFound();
    return { tour };
  },
  head: ({ loaderData }) => {
    const tour = loaderData?.tour;
    if (!tour) return { meta: [{ title: "Tour not found | Prestige Morocco Trip" }, { name: "robots", content: "noindex" }] };
    const base = pageHead({
      title: `${tour.title} (${tour.durationLabel})`,
      description: tour.overview,
      path: `/tours/${tour.slug}`,
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristTrip",
            name: tour.title,
            description: tour.overview,
            touristType: CATEGORY_LABEL[tour.category],
            itinerary: tour.itinerary.map((i) => (i.day ? `${i.day}: ${i.title}` : i.title)),
            provider: { "@type": "TravelAgency", name: SITE.name, url: SITE.url },
          }),
        },
      ],
    };
  },
  notFoundComponent: TourNotFound,
  errorComponent: TourNotFound,
  component: TourPage,
});

function TourNotFound() {
  return (
    <div className="container-site flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-3xl font-semibold">Tour not found</h1>
      <p className="mt-3 text-lg text-muted-foreground">This tour does not exist or has been moved.</p>
      <Button asChild size="xl" className="mt-6">
        <Link to="/tours-and-trips">View All Tours</Link>
      </Button>
    </div>
  );
}

function BookingCard({ tour }: { tour: Tour }) {
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState(2);
  return (
    <div className="rounded-xl border border-border bg-card shadow-card">
      <div className="rounded-t-xl bg-secondary px-6 py-5 text-secondary-foreground">
        <p className="text-sm text-secondary-foreground/75">Price</p>
        <p className="text-2xl font-semibold text-primary">On request</p>
        <p className="mt-1 text-sm text-secondary-foreground/75">Send your dates and group size to receive a quote.</p>
      </div>
      <div className="space-y-4 p-6">
        <Field label="Preferred travel date">
          {(p) => <input {...p} type="date" min={todayIso()} value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />}
        </Field>
        <Field label="Number of travelers">
          {(p) => <Stepper id={p.id} value={adults} min={1} onChange={setAdults} label="travelers" />}
        </Field>
        <Button asChild size="xl" className="w-full">
          <Link to="/booking" search={{ service: tour.slug, adults, ...(date ? { date } : {}) }}>
            Request Booking
          </Link>
        </Button>
        <Button asChild size="xl" variant="whatsapp" className="w-full">
          <a href={whatsappLink(`${tour.title} (${tour.durationLabel})`)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Ask on WhatsApp
          </a>
        </Button>
        <ul className="space-y-2 border-t border-border pt-4 text-[0.95rem]">
          <li>
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2 hover:text-gold-deep">
              <Phone className="size-4 text-gold-deep" aria-hidden="true" /> {SITE.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 break-all hover:text-gold-deep">
              <Mail className="size-4 shrink-0 text-gold-deep" aria-hidden="true" /> {SITE.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

function TourPage() {
  const { tour } = Route.useLoaderData();
  const category = getCategory(tour.category);
  const related = TOURS.filter((t) => t.category === tour.category && t.slug !== tour.slug).slice(0, 3);
  const sections = [
    { id: "overview", label: "Overview", show: Boolean(tour.overview) },
    { id: "itinerary", label: "Itinerary", show: tour.itinerary.length > 0 },
    { id: "included", label: "Included", show: tour.inclusions.length > 0 },
    { id: "highlights", label: "Highlights", show: tour.highlights.length > 0 },
  ].filter((s) => s.show);
  const multiDay = tour.itinerary.some((i) => i.day);
  // A few original photos are small; show those at their own size instead of stretching them.
  const smallPhoto = (image(tour.image)?.w ?? 0) < 700;

  return (
    <div className="pb-20 lg:pb-0">
      <PageHero
        compact
        title={tour.title}
        {...(smallPhoto ? {} : { image: tour.image })}
        crumbs={[
          { label: "Tours & Day Trips", to: "/tours-and-trips" },
          { label: category.navLabel, to: category.to },
          { label: tour.title },
        ]}
      />
      <div className="container-site grid gap-10 py-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:py-16">
        <div className="min-w-0">
          <Lightbox
            images={[{ name: tour.image, alt: tour.title }]}
            {...(smallPhoto ? { featureClass: "aspect-[3/5] w-full max-w-[15rem]" } : {})}
          />

          <dl className="mt-6 grid gap-4 rounded-xl bg-muted p-5 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <Clock className="size-6 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <dt className="text-sm text-muted-foreground">Duration</dt>
                <dd className="font-semibold">{tour.durationLabel}</dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Navigation className="size-6 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <dt className="text-sm text-muted-foreground">Departure</dt>
                <dd className="font-semibold">{tour.departure}</dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="size-6 shrink-0 text-gold-deep" aria-hidden="true" />
              <div>
                <dt className="text-sm text-muted-foreground">Tour type</dt>
                <dd className="font-semibold">{tour.type === "day-trip" ? "One-Day Trip" : CATEGORY_LABEL[tour.category]}</dd>
              </div>
            </div>
          </dl>

          <nav aria-label="Tour sections" className="sticky top-20 z-20 mt-8 -mx-4 overflow-x-auto border-y border-border bg-background px-4 lg:top-24">
            <ul className="flex gap-6">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block whitespace-nowrap border-b-2 border-transparent py-3.5 text-[1.05rem] font-medium hover:border-primary hover:text-gold-deep">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <section id="overview" className="scroll-mt-40 pt-10">
            <h2 className="text-2xl font-semibold md:text-3xl">Overview</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{tour.overview}</p>
            {tour.destinations.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Destinations">
                {tour.destinations.map((d) => (
                  <li key={d}>
                    <Link to="/tours-and-trips" search={{ destination: d }} className="inline-flex rounded-full border border-border px-3.5 py-1.5 text-[0.95rem] hover:border-primary hover:bg-accent">
                      {d}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section id="itinerary" className="scroll-mt-40 pt-12">
            <h2 className="text-2xl font-semibold md:text-3xl">Itinerary</h2>
            <ol className="mt-6 space-y-0">
              {tour.itinerary.map((item, i) => (
                <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < tour.itinerary.length - 1 && <span aria-hidden="true" className="absolute left-[1.3rem] top-11 bottom-0 w-px bg-border" />}
                  <span aria-hidden="true" className="flex size-[2.6rem] shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                    {i + 1}
                  </span>
                  <div className="pt-1.5">
                    {multiDay && item.day && <p className="text-sm font-semibold uppercase tracking-wide text-gold-deep">{item.day}</p>}
                    <p className="text-lg">{item.title}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {tour.inclusions.length > 0 && (
            <section id="included" className="scroll-mt-40 pt-12">
              <h2 className="text-2xl font-semibold md:text-3xl">Inclusions</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {tour.inclusions.map((x) => (
                  <li key={x} className="flex gap-3 rounded-md bg-muted p-3.5">
                    <Check className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {tour.highlights.length > 0 && (
            <section id="highlights" className="scroll-mt-40 pt-12">
              <h2 className="text-2xl font-semibold md:text-3xl">Highlights</h2>
              <ul className="mt-5 space-y-3">
                {tour.highlights.map((x) => (
                  <li key={x} className="flex gap-3 text-lg text-muted-foreground">
                    <Star className="mt-1.5 size-4 shrink-0 fill-primary text-primary" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="mt-12 rounded-xl border border-border p-5 text-muted-foreground">
            Questions about travelling in Morocco? Read our{" "}
            <Link to="/faq" className="font-medium text-gold-deep underline-offset-4 hover:underline">Frequently Asked Questions</Link>.
          </p>
        </div>

        <aside aria-label="Book this tour" className="min-w-0">
          <div className="lg:sticky lg:top-28">
            <BookingCard tour={tour} />
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="bg-muted py-16">
          <div className="container-site">
            <h2 className="mb-8 text-3xl font-semibold">Related Tours</h2>
            <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((t) => (
                <li key={t.slug}><TourCard tour={t} /></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-border bg-background p-3 shadow-float lg:hidden">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{tour.title}</p>
          <p className="text-sm text-muted-foreground">{tour.durationLabel} · Price on request</p>
        </div>
        <Button asChild size="xl" className="shrink-0">
          <Link to="/booking" search={{ service: tour.slug }}>Book Now</Link>
        </Button>
      </div>
    </div>
  );
}
