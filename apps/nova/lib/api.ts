const BASE = process.env.YT_AGENT_API ?? "http://187.127.70.15:8001";
const TOKEN = process.env.YT_AGENT_TOKEN ?? "";
const authHeaders: Record<string, string> = TOKEN ? { "x-api-token": TOKEN } : {};

export interface Rule {
  rule?: string;
  note?: string;
  effective_confidence: number;
  source_quote?: string;
}

export interface ChannelSummary {
  id: string;
  handle: string;
  title: string;
  has_data: boolean;
  buy_count: number;
  sell_count: number;
  risk_count: number;
  last_shift: string | null;
  last_video: { id: string; summary: string } | null;
  top_buy: Rule[];
  top_sell: Rule[];
}

export interface VideoExtract {
  id: string;
  summary: string;
  buy_rules: Rule[];
  sell_rules: Rule[];
  risk_notes: Rule[];
  timing_notes: Rule[];
  shift: { changed: boolean; what_changed: string; vs_prior: string };
}

export interface ChannelDetail {
  handle: string;
  rules: {
    buy_rules: Rule[];
    sell_rules: Rule[];
    risk_notes: Rule[];
    timing_notes: Rule[];
  };
  videos: VideoExtract[];
  changelog: string;
}

export async function fetchStrategies(): Promise<ChannelSummary[]> {
  const res = await fetch(`${BASE}/strategies`, { headers: authHeaders, next: { revalidate: 60 } });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchChannel(handle: string): Promise<ChannelDetail | null> {
  const res = await fetch(`${BASE}/strategies/${handle}`, { headers: authHeaders, next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}
