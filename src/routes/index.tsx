import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Compass, Heart, MapPinned, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/site/CtaBanner";
import { HeroVideo } from "@/components/site/HeroVideo";
import { HomeSearch } from "@/components/site/HomeSearch";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ServiceCard } from "@/components/site/ServiceCard";
import { SiteImg } from "@/components/site/SiteImg";
import { Testimonials } from "@/components/site/Testimonials";
import { TourCard } from "@/components/site/TourCard";
import { CATEGORIES, destinations, image, TOURS } from "@/lib/catalog";
import { EXCELLENCE, HERO, SERVICES, SITE, VEHICLES, whatsappLink, WHO_WE_ARE } from "@/lib/site";
import { pageHead } from "@/lib/seo";
import blogData from "@/content/blog.json";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Prestige Morocco Trip | Morocco Tours, Day Trips & Private Transfers",
      description: WHO_WE_ARE.text,
      path: "/",
    }),
  component: Index,
});

const EXCELLENCE_ICONS = [Heart, MapPinned, Compass, ShieldCheck];

// Two multi-day programs from each category, so every part of the catalogue is represented.
const FEATURED = CATEGORIES.flatMap((c) =>
  TOURS.filter(
    (t) => t.category === c.id && t.type === "tour" && (image(t.image)?.w ?? 0) >= 700,
  ).slice(0, 2),
);
const DAY_TRIPS = TOURS.filter((t) => t.type === "day-trip");
const TOP_DESTINATIONS = destinations()
  .filter((d) => d.image)
  .slice(0, 8);

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Index() {
  return (
    <>
      <section className="relative isolate flex min-h-[34rem] items-center overflow-hidden text-secondary-foreground md:min-h-[40rem]">
        <HeroVideo />
        <div className="absolute inset-0 -z-10 bg-navy-deep/45" />
        <div className="container-site flex flex-col items-center pb-28 pt-16 text-center">
          <h1 className="animate-rise max-w-4xl text-balance text-4xl font-semibold leading-tight md:text-6xl">
            {HERO.title}
          </h1>
          <div className="animate-rise mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="xl">
              <Link to="/booking">{HERO.cta}</Link>
            </Button>
            <Button asChild size="xl" variant="onDark">
              <Link to="/tours-and-trips">Explore Tours</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="container-site relative z-10 -mt-20 md:-mt-12">
        <HomeSearch />
      </div>

      <section className="container-site grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="eyebrow">{SITE.name}</p>
          <h2 className="mt-1 text-3xl font-semibold leading-tight md:text-[2.4rem]">{WHO_WE_ARE.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{WHO_WE_ARE.text}</p>
          <Button asChild size="xl" className="mt-8">
            <Link to="/about-us">Read More</Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <SiteImg name="about-3" alt="Camel caravan in the Merzouga desert" className="col-span-2 aspect-[16/9] w-full rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-xl rounded-bl-xl" sizes="(min-width: 1024px) 50vw, 100vw" />
          <SiteImg name="about-1" alt="Ouzoud waterfalls" className="aspect-[4/3] w-full rounded-xl" sizes="(min-width: 1024px) 25vw, 50vw" />
          <SiteImg name="about-5" alt="Riverside terraces in the Ourika Valley" className="aspect-[4/3] w-full rounded-xl" sizes="(min-width: 1024px) 25vw, 50vw" />
        </div>
      </section>

      <section className="bg-muted py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Go & Discover" title="Popular Destinations" align="center" text="Destinations featured in our tour programs and day trips." />
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {TOP_DESTINATIONS.map((d) => (
              <li key={d.name}>
                <Link
                  to="/tours-and-trips"
                  search={{ destination: d.name }}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-xl"
                >
                  <SiteImg name={d.image ?? ""} alt={d.name} className="size-full transition-transform duration-500 group-hover:scale-110" sizes="(min-width: 768px) 25vw, 50vw" />
                  <span className="absolute inset-0 bg-linear-to-t from-navy-deep/85 via-navy-deep/10 to-transparent transition-colors group-hover:from-navy-deep/95" />
                  <span className="absolute inset-x-0 bottom-0 p-4 text-secondary-foreground">
                    <span className="block text-xl font-semibold">{d.name}</span>
                    <span className="text-[0.95rem] text-primary">
                      ({d.count} {d.count === 1 ? "Trip" : "Trips"})
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-site py-20 lg:py-24">
        <SectionHeading
          eyebrow="Top Pick"
          title="Featured Morocco Tours"
          action={
            <Button asChild variant="secondary" size="xl">
              <Link to="/tours-and-trips">View All Tours <ArrowRight aria-hidden="true" /></Link>
            </Button>
          }
        />
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((t) => (
            <li key={t.slug}><TourCard tour={t} /></li>
          ))}
        </ul>
      </section>

      <section className="bg-muted py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="One-Day Trips"
            title="Day Trips and Excursions"
            action={
              <Button asChild variant="secondary" size="xl">
                <Link to="/tours-and-trips" search={{ type: "day-trip" }}>View All Day Trips <ArrowRight aria-hidden="true" /></Link>
              </Button>
            }
          />
          <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {DAY_TRIPS.slice(0, 6).map((t) => (
              <li key={t.slug}><TourCard tour={t} /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-site py-20 lg:py-24">
        <SectionHeading eyebrow="Our services" title="Airport Transfers and Transportation" align="center" />
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.filter((s) => s.group === "transport").map((s) => (
            <li key={s.id}><ServiceCard service={s} /></li>
          ))}
        </ul>
      </section>

      <section className="bg-muted py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our services"
            title="Travel Services"
            action={
              <Button asChild variant="secondary" size="xl">
                <Link to="/services">All Services <ArrowRight aria-hidden="true" /></Link>
              </Button>
            }
          />
          <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.filter((s) => s.group === "travel").map((s) => (
              <li key={s.id}><ServiceCard service={s} /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-20 text-secondary-foreground lg:py-24">
        <div className="container-site">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-[1.05rem] font-medium text-primary">Why Choose Us</p>
            <h2 className="mt-1 text-3xl font-semibold md:text-[2.4rem]">{EXCELLENCE.title}</h2>
            <p className="mt-3 text-lg text-secondary-foreground/80">{EXCELLENCE.text}</p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXCELLENCE.items.map((item, i) => {
              const Icon = EXCELLENCE_ICONS[i] ?? Compass;
              return (
                <li key={item.title} className="rounded-xl border border-secondary-foreground/15 p-6 transition-colors hover:border-primary">
                  <span className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-secondary-foreground/80">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="container-site py-20 lg:py-24">
        <SectionHeading
          eyebrow="Mercedes Vito & Toyota Prado TX"
          title="Our fleet"
          action={
            <Button asChild variant="secondary" size="xl">
              <Link to="/our-fleet">View Our Fleet <ArrowRight aria-hidden="true" /></Link>
            </Button>
          }
        />
        <ul className="grid gap-7 md:grid-cols-2">
          {VEHICLES.map((v) => (
            <li key={v.id} className="group grid overflow-hidden rounded-xl border border-border bg-card shadow-card sm:grid-cols-[2fr_3fr]">
              <div className="aspect-[4/3] overflow-hidden sm:aspect-auto">
                <SiteImg name={v.images[0]} alt={v.name} className="size-full transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 768px) 20vw, 100vw" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{v.name}</h3>
                <dl className="mt-3 space-y-1.5 text-muted-foreground">
                  {v.specs.slice(0, 2).map(([k, val]) => (
                    <div key={k} className="flex gap-2">
                      <dt className="font-medium text-foreground">{k}:</dt>
                      <dd>{val}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link to="/our-fleet" hash={v.id}>Vehicle Details</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href={whatsappLink(`Hire Car with Driver - ${v.name}`)} target="_blank" rel="noopener noreferrer">Enquire</a>
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="What our travelers say" title="Our Testimonials" align="center" />
          <Testimonials />
        </div>
      </section>

      <section className="container-site py-20 lg:py-24">
        <SectionHeading
          eyebrow="Travel Inspiration"
          title="Our Blog"
          action={
            <Button asChild variant="secondary" size="xl">
              <Link to="/blog">View All Articles <ArrowRight aria-hidden="true" /></Link>
            </Button>
          }
        />
        <ul className="grid gap-7 md:grid-cols-2">
          {blogData.map((post) => (
            <li key={post.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
                <Link to="/$slug" params={{ slug: post.slug }} tabIndex={-1} aria-hidden="true" className="block aspect-[16/9] overflow-hidden">
                  <SiteImg name={post.image} alt="" className="size-full transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 768px) 50vw, 100vw" />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-2 text-[0.95rem] text-gold-deep">
                    <CalendarDays className="size-4" aria-hidden="true" />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </p>
                  <h3 className="mt-2 text-xl font-semibold leading-snug">
                    <Link to="/$slug" params={{ slug: post.slug }} className="hover:text-gold-deep">{post.title}</Link>
                  </h3>
                  <p className="mt-2 flex-1 text-muted-foreground">{post.excerpt}</p>
                  <Link to="/$slug" params={{ slug: post.slug }} className="mt-4 inline-flex items-center gap-1.5 font-medium text-gold-deep underline-offset-4 hover:underline">
                    Read More <ArrowRight className="size-4" aria-hidden="true" />
                    <span className="sr-only">: {post.title}</span>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <CtaBanner />
    </>
  );
}
