import { validateRecord } from "@/impact-lexicon/impactclaim";
import { type Agent } from "@atproto/api";
import type { SessionManager } from "@atproto/api/dist/session-manager";
import { TID } from "@atproto/common-web";
import { HYPERCERT_COLLECTION } from "helper";
import type { ImpactClaimPayload } from "types";

export async function createImpactClaim(
  payload: ImpactClaimPayload,
  agent: Agent
) {
  try {
    const record = {
      ...payload,
      $type: HYPERCERT_COLLECTION,
    };
    const validationResult = validateRecord(record);
    if (!validationResult.success) {
      console.log(validationResult.error.message);
      throw validationResult.error;
    }
    const res = await agent.com.atproto.repo.putRecord({
      repo: agent.assertDid,
      collection: HYPERCERT_COLLECTION,
      rkey: TID.nextStr(),
      record,
      validate: false,
    });
    return res;
  } catch (e) {
    console.log("error creating a record", e);
    throw e;
  }
}