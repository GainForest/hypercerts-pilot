import { validateRecord } from "@/impact-lexicon/impactclaim";
import { type Agent } from "@atproto/api";
import { TID } from "@atproto/common-web";
import { formatGetRecordResponse, formatListRecordsResponse } from "src/helper";
import type { ImpactClaimPayload } from "types";
import { HYPERCERT_COLLECTION } from "./constants";

const collection = HYPERCERT_COLLECTION;

export async function createImpactClaim(
  payload: ImpactClaimPayload,
  agent: Agent
) {
  try {
    const record = {
      ...payload,
      $type: collection,
    };
    const validationResult = validateRecord(record);
    if (!validationResult.success) {
      console.log(validationResult.error.message);
      throw validationResult.error;
    }
    const res = await agent.com.atproto.repo.putRecord({
      repo: agent.assertDid,
      collection,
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

export async function listImpactClaims(agent: Agent) {
  try {
    const res = await agent.com.atproto.repo.listRecords({
      repo: agent.assertDid,
      collection,
    });
    if (!res.success) {
      throw res.data;
    }
    if (res.success) {
      return formatListRecordsResponse(res);
    }
    return res;
  } catch (e) {
    console.log(e);
  }
}

export async function getImpactClaim(rkey: string, agent: Agent) {
  try {
    const res = await agent.com.atproto.repo.getRecord({
      repo: agent.assertDid,
      collection,
      rkey: rkey,
    });
    if (res.success) {
      return formatGetRecordResponse(res);
    }
    return res;
  } catch (e) {
    console.log(e);
  }
}

export async function updateImpactClaim(
  payload: ImpactClaimPayload,
  rkey: string,
  agent: Agent
) {
  try {
    const record = {
      ...payload,
      $type: collection,
    };
    const res = await agent.com.atproto.repo.putRecord({
      repo: agent.assertDid,
      collection,
      rkey,
      record,
    });
    console.log(res);
  } catch (e) {
    console.log(e);
  }
}
