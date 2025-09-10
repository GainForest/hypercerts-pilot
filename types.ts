import {
  type Record as ImpactClaimRecord,
} from "@/impact-lexicon/impactclaim";

export type ImpactClaimPayload = Omit<ImpactClaimRecord, "$type"> & { rkey?: string};