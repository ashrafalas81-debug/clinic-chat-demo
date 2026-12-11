// Ported from src/lib/hep/recommendations.ts (PR #45): the app's default
// exercise picks per diagnosis and stage. Types removed for the static demo.

/** Canonical 5-stage model used by all HEP logic. */


export const STAGE_TO_MIA_PHASE = {
  1: "Phase 1 — Pain Relief & Protection",
  2: "Phase 2 — Range of Motion Restoration",
  3: "Phase 3 — Strength & Stability",
  4: "Phase 4 — Control & Proprioception",
  5: "Phase 5 — Advanced Strengthening & Functional Training",
};

export const MIA_PHASE_TO_STAGE = {
  "Phase 1 — Pain Relief & Protection": 1,
  "Phase 2 — Range of Motion Restoration": 2,
  "Phase 3 — Strength & Stability": 3,
  "Phase 4 — Control & Proprioception": 4,
  "Phase 5 — Advanced Strengthening & Functional Training": 5,
};

export const STAGE_LABELS = {
  1: "Stage 1 — Pain Relief & Protection",
  2: "Stage 2 — Range of Motion",
  3: "Stage 3 — Strength & Stability",
  4: "Stage 4 — Control & Proprioception",
  5: "Stage 5 — Advanced & Functional",
};

/** Legacy 4-value PhaseId kept for backward compatibility with existing UI. */
export const LEGACY_PHASE_ID_TO_STAGE = {
  pain: 1,
  rom: 2,
  strength: 3,
  control: 4,
  function: 5,
};

/**
 * Clinic-level recommendation whitelist: diagnosis -> stage -> exercise codes.
 * Single source of truth shared by the Exercise Therapy tab and the HEP engine.
 */
export const DIAGNOSIS_STAGE_CODES = {
  impingement: {
    1: ["EX-01", "EX-02", "EX-03", "EX-04", "EX-05", "EX-08", "EX-09", "EX-51", "EX-52"],
    2: ["EX-11", "EX-12", "EX-13", "EX-14", "EX-16", "EX-19", "EX-20", "EX-57", "EX-58"],
    3: ["EX-21", "EX-22", "EX-23", "EX-24", "EX-25", "EX-26", "EX-27", "EX-28", "EX-29", "EX-30", "EX-59"],
    4: ["EX-31", "EX-32", "EX-33", "EX-34", "EX-35", "EX-36", "EX-37", "EX-38", "EX-39", "EX-40", "EX-60", "EX-61", "EX-62"],
    5: ["EX-41", "EX-42", "EX-43", "EX-44", "EX-45", "EX-46", "EX-47", "EX-48", "EX-49", "EX-50"],
  },
  "rc-tendinopathy": {
    1: ["EX-01", "EX-02", "EX-03", "EX-04", "EX-05", "EX-06", "EX-09", "EX-51", "EX-52"],
    2: ["EX-11", "EX-12", "EX-13", "EX-14", "EX-16", "EX-18", "EX-19", "EX-20", "EX-57", "EX-58"],
    3: ["EX-21", "EX-22", "EX-23", "EX-24", "EX-25", "EX-26", "EX-27", "EX-28", "EX-29", "EX-30", "EX-59"],
    4: ["EX-31", "EX-32", "EX-33", "EX-34", "EX-35", "EX-36", "EX-37", "EX-38", "EX-39", "EX-40", "EX-60", "EX-61", "EX-62"],
    5: ["EX-41", "EX-42", "EX-43", "EX-44", "EX-45", "EX-46", "EX-47", "EX-48", "EX-49", "EX-50"],
  },
  "rc-tear": {
    1: ["EX-01", "EX-03", "EX-04", "EX-07", "EX-08", "EX-09", "EX-51", "EX-52"],
    2: ["EX-11", "EX-12", "EX-14", "EX-15", "EX-16", "EX-18", "EX-19", "EX-57", "EX-58"],
    3: ["EX-21", "EX-22", "EX-23", "EX-24", "EX-25", "EX-26", "EX-27", "EX-28", "EX-29", "EX-30", "EX-59"],
    4: ["EX-31", "EX-32", "EX-33", "EX-34", "EX-35", "EX-36", "EX-37", "EX-38", "EX-39", "EX-40", "EX-60", "EX-61", "EX-62"],
    5: ["EX-41", "EX-42", "EX-43", "EX-44", "EX-45", "EX-46", "EX-47", "EX-48", "EX-49", "EX-50"],
  },
  biceps: {
    1: ["EX-01", "EX-03", "EX-04", "EX-07", "EX-51", "EX-52", "EX-53", "EX-54"],
    2: ["EX-11", "EX-12", "EX-14", "EX-15", "EX-16", "EX-18", "EX-19", "EX-20", "EX-57", "EX-58"],
    3: ["EX-21", "EX-22", "EX-23", "EX-24", "EX-25", "EX-26", "EX-28", "EX-29", "EX-30", "EX-55", "EX-56", "EX-59"],
    4: ["EX-31", "EX-32", "EX-33", "EX-34", "EX-35", "EX-36", "EX-37", "EX-38", "EX-39", "EX-40", "EX-60", "EX-61", "EX-62"],
    5: ["EX-41", "EX-42", "EX-43", "EX-44", "EX-45", "EX-46", "EX-47", "EX-48", "EX-49", "EX-50"],
  },
  frozen: {
    1: ["EX-01", "EX-07", "EX-08", "EX-09"],
    2: ["EX-14", "EX-15", "EX-16", "EX-18", "EX-57", "EX-58"],
    3: ["EX-21", "EX-22", "EX-23", "EX-26", "EX-28", "EX-59"],
    4: ["EX-31", "EX-32", "EX-33", "EX-37", "EX-60", "EX-61"],
    5: ["EX-41", "EX-42", "EX-43", "EX-44", "EX-47"],
  },
  "gh-oa": {
    1: ["EX-01", "EX-07", "EX-08", "EX-09", "EX-51"],
    2: ["EX-14", "EX-15", "EX-16", "EX-18", "EX-19", "EX-57"],
    3: ["EX-21", "EX-22", "EX-23", "EX-26", "EX-28", "EX-59"],
    4: ["EX-31", "EX-32", "EX-33", "EX-37", "EX-60", "EX-61"],
    5: ["EX-41", "EX-42", "EX-43", "EX-44", "EX-46", "EX-47"],
  },
  "ac-oa": {
    1: ["EX-01", "EX-09", "EX-51", "EX-52"],
    2: ["EX-14", "EX-15", "EX-19", "EX-57"],
    3: ["EX-21", "EX-23", "EX-25", "EX-26", "EX-29", "EX-59"],
    4: ["EX-31", "EX-32", "EX-33", "EX-36", "EX-60", "EX-61"],
    5: ["EX-42", "EX-43", "EX-44", "EX-46", "EX-47"],
  },
  instability: {
    1: ["EX-02", "EX-04", "EX-05", "EX-06", "EX-51"],
    2: ["EX-14", "EX-15", "EX-17", "EX-19", "EX-57"],
    3: ["EX-21", "EX-22", "EX-23", "EX-25", "EX-27", "EX-28", "EX-30", "EX-59"],
    4: ["EX-31", "EX-32", "EX-33", "EX-34", "EX-35", "EX-36", "EX-38", "EX-39", "EX-60", "EX-61", "EX-62"],
    5: ["EX-41", "EX-42", "EX-43", "EX-44", "EX-45", "EX-46", "EX-47", "EX-48", "EX-49"],
  },
};

export const HEP_DIAGNOSIS_IDS = Object.keys(DIAGNOSIS_STAGE_CODES);

/** Legacy MiaPhase-keyed view of the same table (used by the Exercise Therapy tab). */
export const EXERCISE_RECOMMENDATIONS =
  Object.fromEntries(
    Object.entries(DIAGNOSIS_STAGE_CODES).map(([dx, byStage]) => [
      dx,
      Object.fromEntries(
        Object.entries(byStage).map(([stage, codes]) => [
          STAGE_TO_MIA_PHASE[Number(stage)],
          codes,
        ]),
      ),
    ]),
  );
