import type { Mission } from "@/types/domain";

/**
 * Historically, this file held representative, fully-authored sample
 * missions for phases not yet fully authored (product spec section 28,
 * item 4: "representative sample missions for later phases"). As of this
 * update, all 365 missions (phases 1-10) are fully authored — see
 * authored/phase1-*.ts through phase10-*.ts. The last remaining sample
 * (mission 340) has been folded into authored/phase10-part4.ts. This file
 * is kept (exporting an empty array) so data/missions/index.ts's import
 * doesn't need to change; it can be removed in a future cleanup pass.
 */
export const SAMPLE_MISSIONS: Mission[] = [];
