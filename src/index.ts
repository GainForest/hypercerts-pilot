import { Agent } from "@atproto/api";
import type { SessionManager } from "@atproto/api/dist/session-manager";
import {
  createImpactClaim,
  getImpactClaim,
  listImpactClaims,
  updateImpactClaim,
} from "./operations";
import type { ImpactClaimPayload } from "types";

interface clientConfig {
  session: SessionManager;
}
export const createClient = (clientConfig: clientConfig) => {
  const { session } = clientConfig;
  const agent = new Agent(session);
  return {
    async createImpactClaim(payload: ImpactClaimPayload) {
      return createImpactClaim(payload, agent);
    },
    async listImpactClaims() {
      return listImpactClaims(agent);
    },
    async getImpactClaim(rkey: string) {
      return getImpactClaim(rkey, agent);
    },
    async updateImpactClaim(payload: ImpactClaimPayload, rkey: string) {
      return updateImpactClaim(payload, rkey, agent);
    },
  };
};
