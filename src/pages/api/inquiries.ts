import type { APIRoute } from "astro";
import { bookingSchema, contactSchema } from "@/lib/inquiry-schema";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const FAILED = {
  ok: false,
  error: "We could not save your request. Please try again or contact us by phone or WhatsApp.",
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as { type?: string; data?: unknown };

    if (body.type === "booking") {
      const data = bookingSchema.parse(body.data);
      if (data.website) {
        return Response.json({ ok: true });
      }
      const { error } = await supabaseAdmin.from("booking_requests").insert({
        kind: data.kind,
        service: data.service,
        travel_date: data.travelDate ?? null,
        adults: data.adults,
        children: data.children,
        pickup_location: data.pickup || null,
        dropoff_location: data.dropoff || null,
        full_name: data.fullName,
        email: data.email,
        phone: data.phone,
        country: data.country || null,
        message: data.message || null,
        details: data.details ?? {},
      });
      if (error) {
        console.error("booking_requests insert failed", error.message);
        return Response.json(FAILED, { status: 500 });
      }
      return Response.json({ ok: true });
    }

    if (body.type === "contact") {
      const data = contactSchema.parse(body.data);
      if (data.website) {
        return Response.json({ ok: true });
      }
      const { error } = await supabaseAdmin.from("contact_submissions").insert({
        full_name: data.fullName,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject || null,
        message: data.message,
      });
      if (error) {
        console.error("contact_submissions insert failed", error.message);
        return Response.json(FAILED, { status: 500 });
      }
      return Response.json({ ok: true });
    }

    return Response.json(FAILED, { status: 400 });
  } catch (err) {
    console.error("inquiry API error", err);
    return Response.json(FAILED, { status: 400 });
  }
};
