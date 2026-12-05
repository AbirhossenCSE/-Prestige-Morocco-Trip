import { createServerFn } from "@tanstack/react-start";
import { bookingSchema, contactSchema } from "./inquiry-schema";

type Result = { ok: true } | { ok: false; error: string };
const FAILED: Result = {
  ok: false,
  error: "We could not save your request. Please try again or contact us by phone or WhatsApp.",
};

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }): Promise<Result> => {
    if (data.website) return { ok: true };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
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
      return FAILED;
    }
    return { ok: true };
  });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }): Promise<Result> => {
    if (data.website) return { ok: true };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      full_name: data.fullName,
      email: data.email,
      phone: data.phone || null,
      subject: data.subject || null,
      message: data.message,
    });
    if (error) {
      console.error("contact_submissions insert failed", error.message);
      return FAILED;
    }
    return { ok: true };
  });
