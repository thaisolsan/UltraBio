import { supabase } from "@/lib/supabase"

const SESSION_KEY = "ultrabio_demo_session_id"
const ATTRIBUTION_KEY = "ultrabio_demo_attribution"

export function getSessionId(): string {
  let id = sessionStorage.getItem(SESSION_KEY)
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem(SESSION_KEY, id)
  }
  return id
}

export function resetSessionId(): string {
  const id = crypto.randomUUID()
  sessionStorage.setItem(SESSION_KEY, id)
  return id
}

interface Attribution {
  utm_source: string | null
  utm_medium: string | null
  utm_campaign: string | null
  referrer: string | null
}

export function getAttribution(): Attribution {
  const cached = sessionStorage.getItem(ATTRIBUTION_KEY)
  if (cached) return JSON.parse(cached)

  const params = new URLSearchParams(window.location.search)
  const attribution: Attribution = {
    utm_source: params.get("utm_source"),
    utm_medium: params.get("utm_medium"),
    utm_campaign: params.get("utm_campaign"),
    referrer: document.referrer || null,
  }
  sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(attribution))
  return attribution
}

export interface DemoLeadInput {
  name: string
  contact: string
  niche: string
  catalogSize: string
  needsFunnels: boolean
  recommendedPlan: string
  billingCycle: string
}

export async function createDemoLead(input: DemoLeadInput) {
  const attribution = getAttribution()
  const { error } = await supabase.from("demo_leads").insert({
    session_id: getSessionId(),
    name: input.name,
    contact: input.contact,
    niche: input.niche,
    catalog_size: input.catalogSize,
    needs_funnels: input.needsFunnels,
    recommended_plan: input.recommendedPlan,
    billing_cycle: input.billingCycle,
    utm_source: attribution.utm_source,
    utm_medium: attribution.utm_medium,
    utm_campaign: attribution.utm_campaign,
    referrer: attribution.referrer,
  })

  if (error) throw error
}

export async function markDemoLeadClicked() {
  const { error } = await supabase.rpc("mark_demo_lead_clicked", {
    p_session_id: getSessionId(),
  })
  if (error) throw error
}
