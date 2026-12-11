// Builds the library catalogue the clinical chat is allowed to choose from.
// Ported from src/lib/clinic-chat/catalog.ts (PR #45) so the demo reads the
// same data files the app renders. A recommendation the chat makes here always
// exists in the app.
import {
  miaShoulderExerciseLibrary,
  DIAGNOSIS_ID_TO_LABEL,
} from "./data/miaShoulderExerciseLibrary.js";
import {
  miaShoulderManualTherapyLibrary,
  MANUAL_PRIMARY_CODES,
} from "./data/miaShoulderManualTherapyLibrary.js";
import {
  shoulderElectrotherapyLibrary,
  DIAGNOSIS_TO_CONDITION,
} from "./data/shoulderElectrotherapyLibrary.js";
import { EXERCISE_RECOMMENDATIONS } from "./data/recommendations.js";

export const PHASE_SHORT = {
  "Phase 1 — Pain Relief & Protection": "P1 Pain",
  "Phase 2 — Range of Motion Restoration": "P2 ROM",
  "Phase 3 — Strength & Stability": "P3 Strength",
  "Phase 4 — Control & Proprioception": "P4 Control",
  "Phase 5 — Advanced Strengthening & Functional Training": "P5 Advanced",
};

const STAGE_SHORT = {
  "Stage 1 — Pain Relief, Inflammation Control & Inhibition": "S1 Pain",
  "Stage 2 — Range of Motion Restoration & Capsular Stretching": "S2 ROM",
  "Stage 3 — Advanced Dynamic Combined Techniques": "S3 Advanced",
};

function clip(value, max) {
  const text = (value ?? "").replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function exerciseLine(e) {
  return [
    e.code,
    e.name,
    PHASE_SHORT[e.phase] ?? e.phase,
    clip(e.movementType, 40),
    clip((e.equipment || []).join("/") || "-", 30),
    clip(e.dosage, 60),
    clip(e.clinicalBenefit, 110),
    clip(e.precautions, 70),
  ].join(" | ");
}

function manualLine(m) {
  return [
    m.code,
    m.name,
    STAGE_SHORT[m.stage] ?? m.stage,
    clip(m.targetStructures, 50),
    clip(m.whenToInitiate, 70),
    clip(m.dosageAndRepetitions, 50),
    m.safetyLevel === "Advanced — Clinician Only" ? "clinician-only" : "standard",
    clip(m.precautionsAndContraindications, 90),
  ].join(" | ");
}

/** The diagnoses the demo offers: the eight the app has library data for. */
export const DEMO_DIAGNOSES = Object.entries(DIAGNOSIS_ID_TO_LABEL).map(([id, label]) => ({
  id,
  label,
  condition: DIAGNOSIS_TO_CONDITION[id],
}));

export function buildClinicCatalog(diagnosisId, secondaryId) {
  const label = DIAGNOSIS_ID_TO_LABEL[diagnosisId] ?? diagnosisId;
  const secondaryLabel = secondaryId ? DIAGNOSIS_ID_TO_LABEL[secondaryId] ?? secondaryId : null;
  const condition = DIAGNOSIS_TO_CONDITION[diagnosisId];
  const hasLibrary = Boolean(condition) || miaShoulderExerciseLibrary.length > 0;

  if (!condition) {
    return {
      hasLibrary: false,
      diagnosisLabel: label,
      text: `مكتبة التطبيق الحالية فيها بيانات للكتف بس. التشخيص المختار (${label}) لسه مفيش له تمارين/مانيوال/أجهزة في التطبيق، فمينفعش ترشح عناصر بالأكواد. قدرتك هنا إنك تحلل الحالة وتقول رأيك السريري وتوضح إن المكتبة لسه ناقصة للحالة دي.`,
      counts: { exercises: 0, manual: 0, electro: 0 },
    };
  }

  const recommended = {};
  const byPhase = EXERCISE_RECOMMENDATIONS[diagnosisId] ?? {};
  for (const [phase, codes] of Object.entries(byPhase)) {
    if (!codes || !codes.length) continue;
    recommended[PHASE_SHORT[phase] ?? phase] = codes;
  }
  if (secondaryId) {
    const second = EXERCISE_RECOMMENDATIONS[secondaryId] ?? {};
    for (const [phase, codes] of Object.entries(second)) {
      if (!codes || !codes.length) continue;
      const key = PHASE_SHORT[phase] ?? phase;
      recommended[key] = Array.from(new Set([...(recommended[key] ?? []), ...codes]));
    }
  }

  const manualRecommended = {};
  for (const source of [diagnosisId, secondaryId].filter(Boolean)) {
    const byStage = MANUAL_PRIMARY_CODES[source] ?? {};
    for (const [stage, codes] of Object.entries(byStage)) {
      if (!codes || !codes.length) continue;
      const key = STAGE_SHORT[stage] ?? stage;
      manualRecommended[key] = Array.from(new Set([...(manualRecommended[key] ?? []), ...codes]));
    }
  }

  const electroEntries = shoulderElectrotherapyLibrary.filter(
    (entry) =>
      entry.condition === condition ||
      (secondaryLabel && entry.condition === DIAGNOSIS_TO_CONDITION[secondaryId]),
  );
  const electro = electroEntries.length ? electroEntries : shoulderElectrotherapyLibrary;

  // The app's default picks per diagnosis, in one line the model can lean on.
  const deviceDefaults = electro.map(
    (d) => `${d.id} ${d.device} (${d.phase}${d.priority ? ", " + d.priority : ""})`,
  );

  const parts = [];
  parts.push("### كتالوج مكتبة التطبيق (ده المصدر الوحيد المسموح تقترح منه)");
  parts.push(`التشخيص: ${label}${secondaryLabel ? ` + ${secondaryLabel}` : ""}`);
  parts.push(
    `توصية النظام الافتراضية للحالة دي (مرجع، مش بديل عن تفكيرك):\nتمارين: ${
      Object.entries(recommended)
        .map(([phase, codes]) => `${phase}: ${codes.join(", ")}`)
        .join(" · ") || "لا يوجد"
    }\nمانيوال: ${
      Object.entries(manualRecommended)
        .map(([stage, codes]) => `${stage}: ${codes.join(", ")}`)
        .join(" · ") || "لا يوجد"
    }\nأجهزة (اختيار التطبيق الافتراضي للحالة دي): ${deviceDefaults.join(" · ") || "لا يوجد"}`,
  );
  parts.push(
    `\n#### التمارين (${miaShoulderExerciseLibrary.length}) — كود | اسم | مرحلة | نوع الحركة | معدات | جرعة | فايدة سريرية | احتياطات`,
  );
  for (const e of miaShoulderExerciseLibrary) parts.push(exerciseLine(e));
  parts.push(
    `\n#### العلاج اليدوي (${miaShoulderManualTherapyLibrary.length}) — كود | اسم | مرحلة | أنسجة مستهدفة | متى تبدأ | جرعة | مستوى الأمان | احتياطات`,
  );
  for (const m of miaShoulderManualTherapyLibrary) parts.push(manualLine(m));
  parts.push(
    `\n#### الأجهزة (${electro.length}) — معرف | جهاز | مرحلة | أولوية | هدف | أفضل استخدام | معايير | سبب سريري | موانع`,
  );
  for (const d of electro) {
    parts.push(
      [
        d.id,
        d.device,
        d.phase,
        d.priority,
        clip(d.goal, 70),
        clip(d.bestFor, 70),
        clip(
          Object.entries(d.parameters ?? {})
            .map(([k, v]) => `${k}=${v}`)
            .join(", "),
          90,
        ),
        clip(d.clinicalReason, 110),
        clip((d.contraindications ?? []).join(" / "), 90),
      ].join(" | "),
    );
  }
  return {
    hasLibrary: true,
    diagnosisLabel: label,
    text: parts.join("\n"),
    counts: {
      exercises: miaShoulderExerciseLibrary.length,
      manual: miaShoulderManualTherapyLibrary.length,
      electro: electro.length,
    },
  };
}
