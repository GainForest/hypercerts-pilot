export const HYPERCERT_COLLECTION = "com.hypercert.impactclaim"
import {
  Agent,
  ComAtprotoRepoGetRecord,
  ComAtprotoRepoListRecords,
} from "@atproto/api";
import type { SessionManager } from "@atproto/api/dist/session-manager";
import { TID } from "@atproto/common-web";
import {
  validateRecord,
  type Record as ImpactClaimRecord,
} from "@/impact-lexicon/impactclaim";

type ImpactClaimPayload = Omit<ImpactClaimRecord, "$type">;

const collection = "com.hypercert.impactclaim";

const formatListRecordsResponse = (
  response: ComAtprotoRepoListRecords.Response
) => {
  return response.data.records.map(record => ({
    ...record.value,
    uri: record.uri,
  }));
};

const formatGetRecordResponse = (
  response: ComAtprotoRepoGetRecord.Response
) => {
  return { ...response.data.value, uri: response.data.uri };
};

export async function createImpactClaim(
  payload: ImpactClaimPayload,
  session: SessionManager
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

    const agent = new Agent(session);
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

export async function listImpactClaims(session: SessionManager) {
  try {
    const agent = new Agent(session);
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

export async function getImpactClaim(rkey: string, session: SessionManager) {
  try {
    const agent = new Agent(session);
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
  session: SessionManager
) {
  try {
    const recordData = getImpactClaim(rkey, session);
    const record = {
      ...payload,
      $type: collection,
    };
    const agent = new Agent(session);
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