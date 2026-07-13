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

export interface DemoLeadPatch {
  name?: string
  contact?: string
  instagram?: string
  niche?: string
  catalogSize?: string
  needsFunnels?: boolean
  recommendedPlan?: string
  billingCycle?: string
  origem?: string
}

/** Saves whatever fields are known so far. Safe to call repeatedly as the
 * conversation progresses — only non-undefined fields overwrite the row. */
export async function saveDemoProgress(patch: DemoLeadPatch) {
  const attribution = getAttribution()
  const { error } = await supabase.rpc("upsert_demo_lead", {
    p_session_id: getSessionId(),
    p_name: patch.name ?? null,
    p_contact: patch.contact ?? null,
    p_instagram: patch.instagram ?? null,
    p_niche: patch.niche ?? null,
    p_catalog_size: patch.catalogSize ?? null,
    p_needs_funnels: patch.needsFunnels ?? null,
    p_recommended_plan: patch.recommendedPlan ?? null,
    p_billing_cycle: patch.billingCycle ?? null,
    p_origem: patch.origem ?? null,
    p_utm_source: attribution.utm_source,
    p_utm_medium: attribution.utm_medium,
    p_utm_campaign: attribution.utm_campaign,
    p_referrer: attribution.referrer,
  })
  if (error) throw error
}

export async function markDemoLeadClicked() {
  const { error } = await supabase.rpc("mark_demo_lead_clicked", {
    p_session_id: getSessionId(),
  })
  if (error) throw error
}

export interface SignupInput {
  name: string
  email: string
  contact: string
  documentType: "cpf" | "cnpj"
  documentNumber: string
  contactConsent: boolean
  plan: string
  billingCycle: string
  coupon?: string
  origem?: string
}

export async function createSignup(input: SignupInput) {
  const attribution = getAttribution()
  const { data, error } = await supabase.rpc("create_signup", {
    p_name: input.name,
    p_email: input.email,
    p_contact: input.contact,
    p_document_type: input.documentType,
    p_document_number: input.documentNumber,
    p_contact_consent: input.contactConsent,
    p_plan: input.plan,
    p_billing_cycle: input.billingCycle,
    p_coupon: input.coupon ?? null,
    p_origem: input.origem ?? null,
    p_utm_source: attribution.utm_source,
    p_utm_medium: attribution.utm_medium,
    p_utm_campaign: attribution.utm_campaign,
    p_referrer: attribution.referrer,
  })
  if (error) throw error
  return data as string
}
