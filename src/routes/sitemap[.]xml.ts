import { createFileRoute } from "@tanstack/react-router";
import { TOURS } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import blogData from "@/content/blog.json";

const PAGES = [
  "/", "/about-us/", "/services/", "/tours-and-trips/", "/our-fleet/", "/contact-us/", "/blog/", "/faq/",
  "/for-tourists/", "/for-professionals/", "/for-family-events/", "/terms-condistions/", "/privacy-policy/",
  "/book-online/", "/booking/", "/airport-transfers/", "/airport-transfers-booking/",
  "/tours-programs-day-trips-from-marrakech/", "/tours-programs-day-trips-from-casablanca/",
  "/religious-tour-programs-day-trips-from-marrakech-and-casablanca/",
  "/reservation-from-casablanca/", "/reservation-from-marrakech/", "/reservation-religious-tour-programs/",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const urls = [
          ...PAGES,
          ...TOURS.map((t) => `/tours/${t.slug}`),
          ...blogData.map((p) => `/${p.slug}/`),
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${SITE.url}${u}</loc></url>`)
          .join("\n")}\n</urlset>\n`;
        return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
