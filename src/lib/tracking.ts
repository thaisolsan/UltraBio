import { supabase } from "@/lib/supabase"
import { getAttribution, getSessionId } from "@/lib/leads"

export type SiteEventType =
  | "page_view"
  | "cta_click"
  | "demo_started"
  | "demo_step"
  | "demo_cta_click"
  | "signup_started"
  | "signup_completed"

/** Fire-and-forget site-wide tracking. Always awaited internally so the
 * request actually fires (supabase-js query builders are lazy thenables
 * — see the bug fixed in Bio.tsx). Never throws into the caller. */
export async function trackEvent(
  tipo: SiteEventType,
  pagina?: string,
  detalhe?: string
) {
  try {
    const attribution = getAttribution()
    await supabase.rpc("track_site_event", {
      p_session_id: getSessionId(),
      p_tipo: tipo,
      p_pagina: pagina ?? window.location.pathname,
      p_detalhe: detalhe ?? null,
      p_utm_source: attribution.utm_source,
      p_utm_medium: attribution.utm_medium,
      p_utm_campaign: attribution.utm_campaign,
      p_referrer: attribution.referrer,
    })
  } catch (err) {
    console.error("Falha ao registrar evento de rastreamento:", err)
  }
}
