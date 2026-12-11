/**
 * Shoulder Electrotherapy Library
 * Educational — clinically reasoned defaults. Therapist judgment overrides.
 *
 * Coordinate system: x and y are percentages (0–100) relative to the
 * shoulder image container. View is "anterior", "lateral", or "posterior".
 */

// ---------- Reusable anatomical points ----------
// Coordinates are container percentages calibrated for the stable clinical images in public/clinical/shoulder.
const PT = {
  ant: {
    // Bony / joint landmarks
    acJoint:         { view: "anterior", x: 51, y: 22 },   // acromio-clavicular joint
    acromion:        { view: "anterior", x: 56, y: 25 },   // lateral acromion edge
    coracoid:        { view: "anterior", x: 48, y: 27 },   // coracoid process
    greaterTub:      { view: "anterior", x: 61, y: 33 },   // greater tuberosity
    lesserTub:       { view: "anterior", x: 52, y: 33 },   // lesser tuberosity
    bicipitalGroove: { view: "anterior", x: 55, y: 35 },   // long head of biceps groove
    antGH:           { view: "anterior", x: 57, y: 30 },   // anterior glenohumeral joint line
    subacromial:     { view: "anterior", x: 59, y: 32 },   // subacromial space
    // Muscle bellies / motor points
    antDeltoidMP:    { view: "anterior", x: 52, y: 44 },   // anterior deltoid motor point
    midDeltoidMP:    { view: "anterior", x: 65, y: 48 },   // middle deltoid motor point
    latDeltoid:      { view: "anterior", x: 65, y: 55 },   // lateral deltoid bulk
    bicepsBelly:     { view: "anterior", x: 60, y: 68 },   // biceps muscle belly
    pectoral:        { view: "anterior", x: 30, y: 55 },   // pectoralis major
    // Backwards-compat aliases (kept so older entries still resolve)
    bicipital:       { view: "anterior", x: 55, y: 35 },
    deltoidMotor:    { view: "anterior", x: 52, y: 44 },
  },
  lat: {
    acromion:        { view: "lateral", x: 55, y: 25 },
    acJoint:         { view: "lateral", x: 49, y: 22 },
    antGH:           { view: "lateral", x: 50, y: 35 },
    postGH:          { view: "lateral", x: 63, y: 39 },
    subacromial:     { view: "lateral", x: 58, y: 32 },
    greaterTub:      { view: "lateral", x: 61, y: 36 },
    bicipitalGroove: { view: "lateral", x: 50, y: 39 },
    midDeltoidMP:    { view: "lateral", x: 67, y: 50 },
    latDeltoid:      { view: "lateral", x: 68, y: 56 },
    bicepsBelly:     { view: "lateral", x: 58, y: 68 },
    cuffInsertion:   { view: "lateral", x: 64, y: 38 },
  },
  post: {
    // Bony landmarks
    scapularSpine:    { view: "posterior", x: 50, y: 32 }, // along the scapular spine
    medialBorder:     { view: "posterior", x: 39, y: 50 }, // medial scapular border
    inferiorAngle:    { view: "posterior", x: 44, y: 70 }, // inferior scapular angle
    postGH:           { view: "posterior", x: 65, y: 40 }, // posterior glenohumeral joint line
    // Muscles / motor points
    upperTrap:        { view: "posterior", x: 44, y: 15 }, // upper trapezius
    supraspinatus:    { view: "posterior", x: 48, y: 26 }, // supraspinatus belly (above spine)
    supraInsertion:   { view: "posterior", x: 57, y: 28 }, // supraspinatus tendon insertion
    infraspinatus:    { view: "posterior", x: 48, y: 50 }, // infraspinatus belly
    infraInsertion:   { view: "posterior", x: 60, y: 45 }, // infraspinatus insertion on GT
    teresMinor:       { view: "posterior", x: 59, y: 56 }, // teres minor (lateral border)
    postDeltoidMP:    { view: "posterior", x: 69, y: 45 }, // posterior deltoid motor point
    postDeltoid:      { view: "posterior", x: 69, y: 45 },
    // Backwards-compat aliases
    scapula:          { view: "posterior", x: 45, y: 45 },
  },
};

// ---------- Calibrated anterior landmarks for Biceps Tendinopathy ----------
// These percentages are measured against the full 1586×992 anterior source photo.
// The renderer uses the same source aspect ratio, so points stay locked to the
// actual anatomy instead of drifting inside a 16:9 UI container.
const BICEPS_ANT = {
  // Calibrated to the anterior source photo: keep the biceps-tendon line
  // medial to the lateral deltoid bulk and running down the proximal humerus.
  tendonProximal: { view: "anterior", x: 52.0, y: 36.0 },
  tendonMid:      { view: "anterior", x: 53.0, y: 42.0 },
  proximalBiceps: { view: "anterior", x: 54.0, y: 51.0 },
  targetCenter:   { view: "anterior", x: 52.8, y: 40.5 },

  // Explicit IFC corners around the same anterior bicipital target.
  ifcCh1A: { view: "anterior", x: 47.5, y: 32.0 },
  ifcCh1B: { view: "anterior", x: 58.0, y: 48.0 },
  ifcCh2A: { view: "anterior", x: 58.0, y: 32.0 },
  ifcCh2B: { view: "anterior", x: 47.5, y: 48.0 },
};

// ---------- Marker factories ----------
const tens = (a, b) => [
  { ...a, label: "A", type: "electrode", width: 8, height: 5, target: "pain bracket" },
  { ...b, label: "B", type: "electrode", width: 8, height: 5, target: "pain bracket" },
];
const bicepsTens = (a, b) => [
  { ...a, label: "A", type: "electrode", width: 5.5, height: 4.2, target: "long-head biceps tendon bracket" },
  { ...b, label: "B", type: "electrode", width: 5.5, height: 4.2, target: "long-head biceps tendon bracket" },
];
const ifc = (a, b, c, d) => [
  { ...a, label: "Ch1-A", type: "ifc", channel: "1", width: 7, height: 5 },
  { ...b, label: "Ch1-B", type: "ifc", channel: "1", width: 7, height: 5 },
  { ...c, label: "Ch2-A", type: "ifc", channel: "2", width: 7, height: 5 },
  { ...d, label: "Ch2-B", type: "ifc", channel: "2", width: 7, height: 5 },
];
const faradic = (a, b) => [
  { ...a, label: "Motor A", type: "faradic", width: 7, height: 5, target: "motor point" },
  { ...b, label: "Motor B", type: "faradic", width: 7, height: 5, target: "motor point" },
];
const nmes = (a, b) => [
  { ...a, label: "Motor A", type: "nmes", width: 8, height: 5, target: "motor point" },
  { ...b, label: "Motor B", type: "nmes", width: 8, height: 5, target: "motor point" },
];
const us = (a, target) => [{ ...a, label: "US Head", type: "ultrasound", width: 6, height: 5, target }];
const lllt = (...pts) => pts.map((p, i) => ({ ...p, label: `L${i + 1}`, type: "laser", target: "treatment point" }));
const hot = (a, width = 22, height = 19) => [{ ...a, label: "Hot Pack", type: "hotpack", width, height, target: "coverage area" }];
const cryo = (a, width = 19, height = 17) => [{ ...a, label: "Cold Pack", type: "cryo", width, height, target: "coverage area" }];
const infrared = (view, x, y, sourceX, sourceY) => [{ view, x, y, sourceX, sourceY, label: "Target field", type: "infrared", width: 16, height: 14, target: "non-contact heating field" }];

// ---------- Common contraindication sets ----------
const ELEC_CI = ["Pacemaker", "Impaired sensation", "Open wound", "Skin infection", "Malignancy over treatment area"];
const HEAT_CI = ["Acute inflammatory flare", "Impaired sensation", "Open wound", "Malignancy", "Acute fracture"];
const COLD_CI = ["Cold hypersensitivity", "Raynaud's", "Impaired sensation", "Open wound"];
const US_CI   = ["Malignancy over area", "Acute fracture", "Pregnancy over area", "DVT", "Active infection"];
const LASER_CI = ["Malignancy over area", "Pregnancy over area", "Direct eye exposure", "Photosensitive medication"];

// ---------- Parameter presets ----------
const P = {
  tensConventional: { frequency: "80–100 Hz", pulseWidth: "50–100 μs", intensity: "Strong comfortable sensory", duration: "15–20 minutes" },
  tensLowFreq:      { frequency: "2–4 Hz",   pulseWidth: "200–250 μs", intensity: "Strong but tolerable",      duration: "20–30 minutes" },
  ifcPain:          { frequency: "Carrier 4 kHz, AMF 80–120 Hz", sweep: "80–150 Hz", intensity: "Strong comfortable", duration: "15–20 minutes" },
  ifcDeep:          { frequency: "Carrier 4 kHz, AMF 50–100 Hz", sweep: "50–100 Hz", intensity: "Strong comfortable", duration: "15–20 minutes" },
  nmes:             { frequency: "35–50 Hz", pulseWidth: "300–400 μs", onOff: "10 s on / 30 s off", intensity: "Visible contraction", duration: "10–15 minutes" },
  russian:          { frequency: "Carrier 2500 Hz, burst 50 Hz", onOff: "10 s on / 50 s off", intensity: "Strong tetanic contraction", duration: "10–15 minutes" },
  faradic:          { frequency: "50–100 Hz", pulseWidth: "1 ms surged", intensity: "Visible contraction", duration: "8–12 minutes" },
  usPulsed:         { frequency: "1 MHz", intensity: "0.5–1.0 W/cm²", mode: "Pulsed 1:4 (20%)", duration: "5–8 minutes" },
  usPulsedSuperficial: { frequency: "3 MHz", intensity: "0.5–0.8 W/cm²", mode: "Pulsed 1:4 (20%)", duration: "4–6 minutes", area: "Localized tendon / superficial joint field, no larger than 2× ERA" },
  usContinuous:     { frequency: "1 MHz", intensity: "1.0–1.5 W/cm²", mode: "Continuous", duration: "5–8 minutes" },
  laser:            { wavelength: "808–904 nm", dose: "4–8 J/cm² per point", points: "3–5 tender points", duration: "30–60 sec per point" },
  hotpack:          { temperature: "70–75 °C source, 6–8 towel layers", duration: "15–20 minutes" },
  cryo:             { method: "Ice pack with damp towel", duration: "10–15 minutes" },
  infrared:         { method: "Non-contact lamp; follow manufacturer output and distance", duration: "10–15 minutes", monitoring: "Check skin before, at 5 minutes, and after treatment" },
};

// ---------- Helper to build entries ----------
let _id = 0;
const E = (condition, phase, device, priority, fields) => {
  _id += 1;
  return {
    id: `SH_EL${String(_id).padStart(3, "0")}`,
    condition,
    phase,
    device,
    priority, // "primary" | "secondary" | "avoid"
    ...fields,
  };
};

const PHASES = {
  PAIN: "Pain & Inflammation",
  ROM: "Restore ROM",
  STR: "Strengthening",
  FUNC: "Return to Function",
};

// ---------- Library ----------
export const shoulderElectrotherapyLibrary = [
  // ============================================================
  // 1) SHOULDER IMPINGEMENT SYNDROME
  // ============================================================
  E("Shoulder Impingement Syndrome", PHASES.PAIN, "TENS", "primary", {
    goal: "Pain modulation",
    bestFor: "Acute subacromial pain and high irritability",
    timing: "Before manual therapy or before exercise",
    parameters: P.tensConventional,
    placementDescription: "Bracket the painful subacromial / anterolateral shoulder region.",
    clinicalReason: "High-frequency TENS engages gate-control to allow early pain-free movement.",
    contraindications: ELEC_CI,
    // Bracket subacromial space: superior over acromion, inferior over mid deltoid
    markers: tens(PT.ant.acromion, PT.ant.midDeltoidMP),
  }),
  E("Shoulder Impingement Syndrome", PHASES.PAIN, "IFC", "secondary", {
    goal: "Deeper analgesia for subacromial pain",
    bestFor: "Pain not responding to TENS alone",
    timing: "Before manual therapy",
    parameters: P.ifcPain,
    placementDescription: "Cross-fire over subacromial space — anterior and posterior pairs.",
    clinicalReason: "Interferential pattern reaches deeper structures than surface TENS.",
    contraindications: ELEC_CI,
    // Quadripolar cross-fire through subacromial space (ant↘ + post↗)
    markers: ifc(PT.ant.acromion, PT.ant.midDeltoidMP, PT.post.supraspinatus, PT.post.infraInsertion),
  }),
  E("Shoulder Impingement Syndrome", PHASES.PAIN, "Cryotherapy", "secondary", {
    goal: "Reduce subacromial inflammation",
    bestFor: "Post-activity flare, acute irritability",
    timing: "After exercise or end of session",
    parameters: P.cryo,
    placementDescription: "Conform pack to anterolateral shoulder over subacromial space.",
    clinicalReason: "Vasoconstriction and reduced nociceptor firing.",
    contraindications: COLD_CI,
    markers: cryo(PT.ant.subacromial),
  }),
  E("Shoulder Impingement Syndrome", PHASES.PAIN, "Therapeutic Ultrasound", "secondary", {
    goal: "Non-thermal treatment of a localized irritable supraspinatus / subacromial target",
    bestFor: "A clearly localized superficial cuff target after screening, not diffuse pain",
    timing: "Before exercise or manual therapy",
    parameters: P.usPulsedSuperficial,
    placementDescription: "Treat the superficial supraspinatus footprint immediately inferior to the lateral acromion with a continuously moving head.",
    clinicalReason: "A 3 MHz pulsed application matches the superficial target and limits thermal loading during an irritable phase.",
    contraindications: US_CI,
    markers: us({ view: "lateral", x: 61, y: 34 }, "supraspinatus footprint / subacromial field"),
  }),
  E("Shoulder Impingement Syndrome", PHASES.PAIN, "Low Level Laser", "secondary", {
    goal: "Focal photobiomodulation for subacromial pain",
    bestFor: "Discrete tender points at the anterior and lateral cuff insertion",
    timing: "Before exercise",
    parameters: { ...P.laser, points: "3 explicit subacromial / cuff points" },
    placementDescription: "Apply three focal points along the anterior-to-lateral supraspinatus footprint; protect the eyes.",
    clinicalReason: "The points follow the symptomatic tendon footprint rather than an electrode field.",
    contraindications: LASER_CI,
    markers: lllt(
      { view: "lateral", x: 57, y: 31 },
      { view: "lateral", x: 62, y: 35 },
      { view: "lateral", x: 65, y: 40 },
    ),
  }),
  E("Shoulder Impingement Syndrome", PHASES.ROM, "Hot Pack", "primary", {
    goal: "Pre-stretch tissue warm-up",
    bestFor: "Stiffness without active inflammation",
    timing: "Before manual therapy or stretching",
    parameters: P.hotpack,
    placementDescription: "Drape over posterior cuff and scapular region.",
    clinicalReason: "Increased tissue extensibility before mobility work.",
    contraindications: HEAT_CI,
    // Cover posterior cuff + scapular region
    markers: hot(PT.post.infraspinatus),
  }),
  E("Shoulder Impingement Syndrome", PHASES.ROM, "Therapeutic Ultrasound", "secondary", {
    goal: "Subacromial tissue conditioning",
    bestFor: "Persistent soft-tissue irritability before mobility",
    timing: "Before manual therapy",
    parameters: P.usPulsed,
    placementDescription: "Small circular strokes over subacromial space; arm in slight extension.",
    clinicalReason: "Pulsed mode for non-thermal tissue effects when irritability persists.",
    contraindications: US_CI,
    // US head centered over subacromial space / supraspinatus footprint
    markers: us(PT.ant.subacromial),
  }),
  E("Shoulder Impingement Syndrome", PHASES.STR, "NMES / Russian", "secondary", {
    goal: "Cuff and scapular activation",
    bestFor: "Cuff inhibition limiting active control",
    timing: "Before exercise (as activation prime)",
    parameters: P.nmes,
    placementDescription: "Over infraspinatus belly and middle deltoid.",
    clinicalReason: "Augments voluntary activation when inhibition is present.",
    contraindications: ELEC_CI,
    // Infraspinatus motor point + middle deltoid (force-couple for elevation)
    markers: nmes(PT.post.infraspinatus, PT.post.postDeltoidMP),
  }),
  E("Shoulder Impingement Syndrome", PHASES.FUNC, "TENS", "avoid", {
    goal: "Symptom flare only",
    bestFor: "Post-loading flare; not routine",
    timing: "After exercise if flare occurs",
    parameters: P.tensConventional,
    placementDescription: "Bracket painful area only when needed.",
    clinicalReason: "Functional phase should prioritize progressive loading, not passive modalities.",
    contraindications: ELEC_CI,
    markers: tens(PT.ant.acromion, PT.ant.midDeltoidMP),
  }),

  // ============================================================
  // 2) ROTATOR CUFF TENDINOPATHY
  // ============================================================
  E("Rotator Cuff Tendinopathy", PHASES.PAIN, "TENS", "primary", {
    goal: "Pain modulation",
    bestFor: "Activity-related cuff pain",
    timing: "Before exercise",
    parameters: P.tensConventional,
    placementDescription: "Bracket painful lateral / posterolateral shoulder.",
    clinicalReason: "Allows pain-free isometrics and graded loading.",
    contraindications: ELEC_CI,
    // Bracket the symptomatic cuff insertion on the greater tuberosity
    markers: tens(PT.post.supraInsertion, PT.post.infraInsertion),
  }),
  E("Rotator Cuff Tendinopathy", PHASES.PAIN, "Cryotherapy", "primary", {
    goal: "Post-activity flare control",
    bestFor: "Reactive tendinopathy after loading",
    timing: "After exercise",
    parameters: P.cryo,
    placementDescription: "Over painful cuff insertion (lateral shoulder).",
    clinicalReason: "Manages reactive pain without compromising tendon adaptation.",
    contraindications: COLD_CI,
    markers: cryo(PT.ant.greaterTub),
  }),
  E("Rotator Cuff Tendinopathy", PHASES.PAIN, "Low Level Laser", "secondary", {
    goal: "Tendon analgesia and tissue support",
    bestFor: "Chronic tendinopathy with localized tender points",
    timing: "Before exercise",
    parameters: P.laser,
    placementDescription: "Tender points along supraspinatus / infraspinatus.",
    clinicalReason: "Photobiomodulation may reduce pain in chronic tendinopathy.",
    contraindications: LASER_CI,
    // Laser points along supraspinatus & infraspinatus tendon insertions on GT
    markers: lllt(PT.post.supraInsertion, PT.post.infraInsertion, PT.ant.greaterTub),
  }),
  E("Rotator Cuff Tendinopathy", PHASES.PAIN, "IFC", "secondary", {
    goal: "Analgesic cross-fire through the symptomatic lateral cuff region",
    bestFor: "Pain that remains too limiting for graded cuff loading despite simpler analgesia",
    timing: "Before exercise",
    parameters: P.ifcPain,
    placementDescription: "Four pads form two diagonals across the lateral cuff target: superior-anterior to inferior-posterior, and superior-posterior to inferior-anterior.",
    clinicalReason: "The quadripolar field crosses the painful cuff insertion without borrowing a TENS or pack position.",
    contraindications: ELEC_CI,
    markers: ifc(
      { view: "lateral", x: 54, y: 29 },
      { view: "lateral", x: 70, y: 47 },
      { view: "lateral", x: 69, y: 29 },
      { view: "lateral", x: 54, y: 47 },
    ),
  }),
  E("Rotator Cuff Tendinopathy", PHASES.ROM, "Therapeutic Ultrasound", "secondary", {
    goal: "Tendon tissue conditioning",
    bestFor: "Irritable tendon during early mobility",
    timing: "Before manual therapy",
    parameters: P.usPulsed,
    placementDescription: "Small strokes over supraspinatus insertion.",
    clinicalReason: "Pulsed mode for irritable tendinopathy.",
    contraindications: US_CI,
    // US head directly over supraspinatus tendon insertion
    markers: us(PT.post.supraInsertion),
  }),
  E("Rotator Cuff Tendinopathy", PHASES.STR, "NMES / Russian", "secondary", {
    goal: "Cuff activation prime",
    bestFor: "Inhibition with painful isometrics",
    timing: "Before exercise",
    parameters: P.russian,
    placementDescription: "Over infraspinatus and posterior deltoid.",
    clinicalReason: "Supports voluntary contraction; never replaces progressive loading.",
    contraindications: ELEC_CI,
    markers: nmes(PT.post.infraspinatus, PT.post.postDeltoidMP),
  }),
  E("Rotator Cuff Tendinopathy", PHASES.FUNC, "Cryotherapy", "avoid", {
    goal: "Flare control only",
    bestFor: "Post-load symptom flare",
    timing: "After exercise",
    parameters: P.cryo,
    placementDescription: "Over reactive cuff region.",
    clinicalReason: "Loading is the priority; passive modalities optional.",
    contraindications: COLD_CI,
    markers: cryo(PT.post.infraInsertion),
  }),

  // ============================================================
  // 3) ROTATOR CUFF TEAR
  // ============================================================
  E("Rotator Cuff Tear", PHASES.PAIN, "Cryotherapy", "primary", {
    goal: "Acute pain and swelling control",
    bestFor: "Acute partial tears / post-injury",
    timing: "End of session",
    parameters: P.cryo,
    placementDescription: "Over lateral / posterior cuff.",
    clinicalReason: "Reduces inflammatory pain in the acute phase.",
    contraindications: COLD_CI,
    markers: cryo(PT.post.infraInsertion),
  }),
  E("Rotator Cuff Tear", PHASES.PAIN, "TENS", "primary", {
    goal: "Analgesia for tolerable movement",
    bestFor: "Pain limiting gentle motion",
    timing: "Before exercise",
    parameters: P.tensConventional,
    placementDescription: "Bracket painful posterior / lateral shoulder.",
    clinicalReason: "Allows tolerated pendular and assisted motion.",
    contraindications: ELEC_CI,
    // Bracket the GH joint anteriorly and posteriorly around the tear region
    markers: tens(PT.post.infraInsertion, PT.ant.greaterTub),
  }),
  E("Rotator Cuff Tear", PHASES.PAIN, "IFC", "secondary", {
    goal: "Deeper analgesia centered on the painful cuff / GH region",
    bestFor: "Pain limiting protected motion when IFC is clinically appropriate",
    timing: "Before protected exercise or manual therapy",
    parameters: P.ifcPain,
    placementDescription: "Use four explicit pads on anterior and posterior views. Channel 1 runs anterior-superior to posterior-inferior; Channel 2 runs posterior-superior to anterior-inferior, crossing the painful cuff target.",
    clinicalReason: "The two diagonals create a quadripolar field through the tear-related painful region while keeping all pads on intact soft tissue.",
    contraindications: [...ELEC_CI, "Uncleared immediate post-operative repair"],
    markers: ifc(
      { view: "anterior", x: 53, y: 25 },
      { view: "posterior", x: 62, y: 49 },
      { view: "posterior", x: 54, y: 29 },
      { view: "anterior", x: 66, y: 46 },
    ),
  }),
  E("Rotator Cuff Tear", PHASES.PAIN, "Therapeutic Ultrasound", "secondary", {
    goal: "Non-thermal treatment of a localized superficial cuff target",
    bestFor: "A conservatively managed, localized and medically screened cuff lesion; not an uncleared fresh repair",
    timing: "Before protected exercise",
    parameters: P.usPulsedSuperficial,
    placementDescription: "Treat the localized supraspinatus / posterior cuff footprint with a continuously moving head over a field no larger than 2× ERA.",
    clinicalReason: "3 MHz pulsed ultrasound matches the superficial tendon footprint and avoids a heating goal in the pain phase.",
    contraindications: [...US_CI, "Uncleared immediate post-operative repair"],
    markers: us({ view: "lateral", x: 63, y: 38 }, "localized rotator-cuff tendon footprint"),
  }),
  E("Rotator Cuff Tear", PHASES.PAIN, "Low Level Laser", "secondary", {
    goal: "Focal analgesic photobiomodulation along the cuff footprint",
    bestFor: "Conservative cuff tears with discrete tender tendon points",
    timing: "Before protected exercise",
    parameters: { ...P.laser, points: "3 explicit cuff-footprint points" },
    placementDescription: "Treat three focal points from the supraspinatus footprint to the posterior cuff insertion; do not irradiate through clothing.",
    clinicalReason: "Focal points follow the involved tendon anatomy and are independent of the IFC or TENS coordinates.",
    contraindications: LASER_CI,
    markers: lllt(
      { view: "posterior", x: 55, y: 27 },
      { view: "posterior", x: 60, y: 36 },
      { view: "posterior", x: 62, y: 45 },
    ),
  }),
  E("Rotator Cuff Tear", PHASES.ROM, "IFC", "secondary", {
    goal: "Analgesia during gentle ROM",
    bestFor: "Pain limiting assisted mobility",
    timing: "Before manual therapy",
    parameters: P.ifcPain,
    placementDescription: "Cross-fire over GH joint, anterior and posterior.",
    clinicalReason: "Deeper analgesia during early controlled motion.",
    contraindications: ELEC_CI,
    markers: ifc(PT.ant.antGH, PT.ant.midDeltoidMP, PT.post.postGH, PT.post.infraInsertion),
  }),
  E("Rotator Cuff Tear", PHASES.STR, "NMES / Russian", "secondary", {
    goal: "Cuff re-education when medically cleared",
    bestFor: "Post-surgical phase per surgeon protocol",
    timing: "Before exercise",
    parameters: P.nmes,
    placementDescription: "Over infraspinatus / deltoid; only within cleared ROM.",
    clinicalReason: "Supports re-activation only when tissue can tolerate contraction.",
    contraindications: [...ELEC_CI, "Post-op precautions not yet cleared"],
    markers: nmes(PT.post.infraspinatus, PT.post.postDeltoidMP),
  }),
  E("Rotator Cuff Tear", PHASES.FUNC, "TENS", "avoid", {
    goal: "Flare control only",
    bestFor: "Pain after functional loading",
    timing: "After exercise",
    parameters: P.tensConventional,
    placementDescription: "Bracket painful region only when needed.",
    clinicalReason: "Active loading drives recovery; modalities are adjunct.",
    contraindications: ELEC_CI,
    markers: tens(PT.post.infraInsertion, PT.ant.greaterTub),
  }),
  E("Rotator Cuff Tear", PHASES.ROM, "Hot Pack", "secondary", {
    goal: "Pre-mobilization warm-up",
    bestFor: "Chronic / late-rehab cuff tear with capsular tightness",
    timing: "Before manual therapy or stretching",
    parameters: P.hotpack,
    placementDescription: "Drape over posterior cuff and scapular region — avoid a fresh surgical scar.",
    clinicalReason: "Improves tissue extensibility before mobility work; not suitable in the acute post-op window.",
    contraindications: HEAT_CI,
    markers: hot(PT.post.infraspinatus),
  }),
  E("Rotator Cuff Tear", PHASES.ROM, "Low Level Laser", "secondary", {
    goal: "Tendon healing support",
    bestFor: "Chronic conservative cuff tear with persistent tender points",
    timing: "Before exercise",
    parameters: P.laser,
    placementDescription: "Tender points along supraspinatus / infraspinatus footprints.",
    clinicalReason: "Photobiomodulation may support tendon healing and reduce localized pain.",
    contraindications: LASER_CI,
    markers: lllt(PT.post.supraInsertion, PT.post.infraInsertion, PT.ant.greaterTub),
  }),

  // ============================================================
  // 4) BICEPS TENDINOPATHY
  // ============================================================
  E("Biceps Tendinopathy", PHASES.PAIN, "TENS", "primary", {
    goal: "Anterior shoulder analgesia",
    bestFor: "Pain over bicipital groove",
    timing: "Before exercise",
    parameters: P.tensConventional,
    placementDescription: "Bracket the bicipital groove anteriorly.",
    clinicalReason: "Allows tolerated isometric / isotonic loading.",
    contraindications: ELEC_CI,
    // Bracket bicipital groove: proximal over groove, distal along biceps belly
    markers: tens(PT.ant.bicipitalGroove, PT.ant.bicepsBelly),
  }),
  E("Biceps Tendinopathy", PHASES.PAIN, "Cryotherapy", "primary", {
    goal: "Reactive tendon flare control",
    bestFor: "Post-load anterior shoulder pain",
    timing: "After exercise",
    parameters: P.cryo,
    placementDescription: "Over bicipital groove.",
    clinicalReason: "Reduces reactive pain after loading.",
    contraindications: COLD_CI,
    markers: cryo(PT.ant.bicipitalGroove),
  }),
  E("Biceps Tendinopathy", PHASES.PAIN, "Low Level Laser", "secondary", {
    goal: "Tendon analgesia",
    bestFor: "Chronic tendon irritation",
    timing: "Before exercise",
    parameters: P.laser,
    placementDescription: "Tender points along bicipital groove.",
    clinicalReason: "May reduce localized tendon pain.",
    contraindications: LASER_CI,
    // Three points along the long head of biceps tendon (proximal → distal)
    markers: lllt(
      { view: "anterior", x: 54, y: 30, label: "L1", type: "laser" },
      PT.ant.bicipitalGroove,
      { view: "anterior", x: 57, y: 48, label: "L3", type: "laser" },
    ),
  }),
  E("Biceps Tendinopathy", PHASES.PAIN, "IFC", "secondary", {
    goal: "Analgesia centered on the proximal long-head biceps tendon",
    bestFor: "Substantial localized anterior pain that limits initial loading",
    timing: "Before exercise",
    parameters: P.ifcPain,
    placementDescription: "Four small pads surround the proximal bicipital groove. Channel 1 and Channel 2 form opposite diagonals through the tendon target.",
    clinicalReason: "The explicit anterior cross-fire centers on the groove without placing a pad directly over the most tender point.",
    contraindications: ELEC_CI,
    markers: ifc(BICEPS_ANT.ifcCh1A, BICEPS_ANT.ifcCh1B, BICEPS_ANT.ifcCh2A, BICEPS_ANT.ifcCh2B),
  }),
  E("Biceps Tendinopathy", PHASES.PAIN, "Therapeutic Ultrasound", "secondary", {
    goal: "Non-thermal treatment of the superficial long-head biceps tendon",
    bestFor: "A localized subacute tendon target with controlled irritability",
    timing: "Before exercise",
    parameters: P.usPulsedSuperficial,
    placementDescription: "Move a small ultrasound head along the proximal bicipital groove over a field no larger than 2× ERA.",
    clinicalReason: "The proximal tendon is superficial, so 3 MHz pulsed ultrasound is the device-specific choice in this phase.",
    contraindications: US_CI,
    markers: us(BICEPS_ANT.targetCenter, "proximal long-head biceps tendon in the bicipital groove"),
  }),
  E("Biceps Tendinopathy", PHASES.ROM, "Therapeutic Ultrasound", "secondary", {
    goal: "Tendon tissue conditioning",
    bestFor: "Persistent local irritability",
    timing: "Before manual therapy",
    parameters: P.usPulsed,
    placementDescription: "Small strokes along bicipital groove.",
    clinicalReason: "Pulsed mode for irritable tendon tissue.",
    contraindications: US_CI,
    markers: us(PT.ant.bicipitalGroove),
  }),
  E("Biceps Tendinopathy", PHASES.ROM, "Hot Pack", "secondary", {
    goal: "Anterior tissue warm-up",
    bestFor: "Chronic biceps tendinopathy with stiffness before stretching",
    timing: "Before manual therapy or stretching",
    parameters: P.hotpack,
    placementDescription: "Drape over anterior shoulder covering the bicipital groove.",
    clinicalReason: "Improves anterior soft-tissue extensibility before biceps / anterior capsule work.",
    contraindications: HEAT_CI,
    markers: hot(PT.ant.bicipitalGroove),
  }),
  E("Biceps Tendinopathy", PHASES.STR, "NMES / Russian", "avoid", {
    goal: "Only when biceps inhibition is present",
    bestFor: "Rarely indicated",
    timing: "Before exercise",
    parameters: P.nmes,
    placementDescription: "Over biceps muscle belly.",
    clinicalReason: "Loading exercises usually sufficient.",
    contraindications: ELEC_CI,
    // Over biceps muscle belly (proximal motor point + distal belly)
    markers: nmes(
      { view: "anterior", x: 58, y: 55 },
      PT.ant.bicepsBelly,
    ),
  }),
  E("Biceps Tendinopathy", PHASES.FUNC, "Cryotherapy", "avoid", {
    goal: "Flare control",
    bestFor: "Post high-load activity",
    timing: "After exercise",
    parameters: P.cryo,
    placementDescription: "Over bicipital groove.",
    clinicalReason: "Adjunct only; progressive loading is primary.",
    contraindications: COLD_CI,
    markers: cryo(PT.ant.bicipitalGroove),
  }),

  // ============================================================
  // 5) ADHESIVE CAPSULITIS / FROZEN SHOULDER
  // ============================================================
  E("Adhesive Capsulitis (Frozen Shoulder)", PHASES.PAIN, "IFC", "primary", {
    goal: "Deep analgesia for capsular pain",
    bestFor: "High irritability and night pain",
    timing: "Before manual therapy",
    parameters: P.ifcDeep,
    placementDescription: "Cross-fire over the GH joint, anterior and posterior.",
    clinicalReason: "Reaches deeper capsular structures than superficial TENS.",
    contraindications: ELEC_CI,
    // Wide capsular cross-fire: anterior capsule (coracoid → axilla) crossing
    // posterior capsule (post GH → inferior scapula)
    markers: ifc(PT.ant.coracoid, PT.ant.latDeltoid, PT.post.postGH, PT.post.infraspinatus),
  }),
  E("Adhesive Capsulitis (Frozen Shoulder)", PHASES.PAIN, "TENS", "secondary", {
    goal: "Pain modulation",
    bestFor: "Night pain self-management",
    timing: "End of session / home use",
    parameters: P.tensConventional,
    placementDescription: "Bracket painful GH region.",
    clinicalReason: "Useful adjunct for persistent pain.",
    contraindications: ELEC_CI,
    markers: tens(PT.ant.antGH, PT.post.postGH),
  }),
  E("Adhesive Capsulitis (Frozen Shoulder)", PHASES.PAIN, "Cryotherapy", "secondary", {
    goal: "Short-term pain modulation during a highly irritable flare",
    bestFor: "Painful / freezing-stage flare after tolerated movement",
    timing: "End of session",
    parameters: { ...P.cryo, method: "Flexible cold pack with protective damp towel; inspect skin" },
    placementDescription: "Conform one flexible pack around the lateral GH region without compressing the axilla.",
    clinicalReason: "A broad lateral coverage field provides temporary symptom relief without implying capsular correction.",
    contraindications: COLD_CI,
    markers: cryo({ view: "lateral", x: 59, y: 40 }, 20, 18),
  }),
  E("Adhesive Capsulitis (Frozen Shoulder)", PHASES.ROM, "Hot Pack", "primary", {
    goal: "Tissue warm-up before stretching",
    bestFor: "Frozen phase — capsular stiffness",
    timing: "Before manual therapy / stretching",
    parameters: P.hotpack,
    placementDescription: "Drape over the shoulder covering anterior and posterior capsule.",
    clinicalReason: "Improves tissue extensibility before sustained stretching.",
    contraindications: HEAT_CI,
    markers: hot({ view: "posterior", x: 58, y: 42, label: "Hot Pack", type: "hotpack" }),
  }),
  E("Adhesive Capsulitis (Frozen Shoulder)", PHASES.ROM, "Therapeutic Ultrasound", "primary", {
    goal: "Deep capsular heating",
    bestFor: "Capsular tightness, low irritability",
    timing: "Immediately before mobilization / stretching",
    parameters: P.usContinuous,
    placementDescription: "Anterior and posterior capsule, slow circular strokes.",
    clinicalReason: "Continuous mode for thermal effect on deep capsule.",
    contraindications: US_CI,
    // US over anterior capsule (rotator interval) - main capsular tightness site
    markers: us(PT.ant.antGH),
  }),
  E("Adhesive Capsulitis (Frozen Shoulder)", PHASES.ROM, "TENS", "secondary", {
    goal: "Reduce capsular pain that limits mobility work",
    bestFor: "Residual peri-GH pain during the frozen phase",
    timing: "Before manual therapy",
    parameters: P.tensConventional,
    placementDescription: "Place one pad anterior to the GH line and one over the posterior GH region to bracket the symptomatic joint.",
    clinicalReason: "The two-pad setup is for pain modulation only and does not claim to alter capsular stiffness.",
    contraindications: ELEC_CI,
    markers: tens({ view: "anterior", x: 55, y: 32 }, { view: "posterior", x: 64, y: 42 }),
  }),
  E("Adhesive Capsulitis (Frozen Shoulder)", PHASES.ROM, "IFC", "secondary", {
    goal: "Deep analgesia immediately before capsular mobility work",
    bestFor: "Pain-limited mobilization with intact skin and sensation",
    timing: "Before manual therapy",
    parameters: P.ifcDeep,
    placementDescription: "Two explicit diagonals cross the GH capsule using anterior and posterior pads.",
    clinicalReason: "The quadripolar field centers on the painful joint while the mobility intervention remains the active treatment.",
    contraindications: ELEC_CI,
    markers: ifc(
      { view: "anterior", x: 49, y: 27 },
      { view: "posterior", x: 66, y: 48 },
      { view: "posterior", x: 55, y: 32 },
      { view: "anterior", x: 65, y: 45 },
    ),
  }),
  E("Adhesive Capsulitis (Frozen Shoulder)", PHASES.ROM, "Infrared Therapy", "secondary", {
    goal: "Superficial warm-up before mobility",
    bestFor: "Low-irritability stiffness with intact thermal sensation",
    timing: "Before manual therapy or stretching",
    parameters: P.infrared,
    placementDescription: "Aim the non-contact source at the lateral and posterolateral shoulder field; use manufacturer-guided distance and output.",
    clinicalReason: "A dedicated non-contact field warms the superficial shoulder region without reusing an electrode or pack marker.",
    contraindications: HEAT_CI,
    markers: infrared("lateral", 60, 41, 31, 17),
  }),
  E("Adhesive Capsulitis (Frozen Shoulder)", PHASES.STR, "NMES / Russian", "secondary", {
    goal: "Cuff / scapular activation",
    bestFor: "Inhibition limiting active control",
    timing: "Before exercise",
    parameters: P.nmes,
    placementDescription: "Over infraspinatus and middle deltoid.",
    clinicalReason: "Supports active recovery as ROM improves.",
    contraindications: ELEC_CI,
    markers: nmes(PT.post.infraspinatus, PT.ant.midDeltoidMP),
  }),
  E("Adhesive Capsulitis (Frozen Shoulder)", PHASES.FUNC, "TENS", "avoid", {
    goal: "Residual pain flare",
    bestFor: "Not routine",
    timing: "After exercise if needed",
    parameters: P.tensConventional,
    placementDescription: "Bracket painful region.",
    clinicalReason: "Functional progression is primary driver.",
    contraindications: ELEC_CI,
    markers: tens(PT.ant.antGH, PT.post.postGH),
  }),

  // ============================================================
  // 6) GLENOHUMERAL OSTEOARTHRITIS
  // ============================================================
  E("Glenohumeral Osteoarthritis", PHASES.PAIN, "IFC", "primary", {
    goal: "Deep joint analgesia",
    bestFor: "Deep GH joint pain",
    timing: "Before manual therapy",
    parameters: P.ifcDeep,
    placementDescription: "Cross-fire across GH joint.",
    clinicalReason: "Penetrates to deep joint structures.",
    contraindications: ELEC_CI,
    // Tighter cross-fire centered on the GH joint line itself
    markers: ifc(PT.ant.antGH, PT.ant.midDeltoidMP, PT.post.postGH, PT.post.teresMinor),
  }),
  E("Glenohumeral Osteoarthritis", PHASES.PAIN, "TENS", "secondary", {
    goal: "Pain modulation",
    bestFor: "Self-management between sessions",
    timing: "End of session / home use",
    parameters: P.tensConventional,
    placementDescription: "Bracket painful GH region.",
    clinicalReason: "Patient-controlled analgesia adjunct.",
    contraindications: ELEC_CI,
    markers: tens(PT.ant.antGH, PT.post.postGH),
  }),
  E("Glenohumeral Osteoarthritis", PHASES.ROM, "Hot Pack", "primary", {
    goal: "Reduce joint stiffness",
    bestFor: "Morning stiffness, chronic OA",
    timing: "Before manual therapy / exercise",
    parameters: P.hotpack,
    placementDescription: "Drape over shoulder covering capsule.",
    clinicalReason: "Improves comfort and extensibility before mobility.",
    contraindications: HEAT_CI,
    markers: hot({ view: "anterior", x: 58, y: 38, label: "Hot Pack", type: "hotpack" }),
  }),
  E("Glenohumeral Osteoarthritis", PHASES.ROM, "Therapeutic Ultrasound", "secondary", {
    goal: "Periarticular tissue conditioning",
    bestFor: "Capsular stiffness with chronic OA",
    timing: "Before mobilization",
    parameters: P.usContinuous,
    placementDescription: "Anterior and posterior capsule.",
    clinicalReason: "Thermal effect supports mobility work.",
    contraindications: US_CI,
    markers: us(PT.post.postGH),
  }),
  E("Glenohumeral Osteoarthritis", PHASES.ROM, "TENS", "secondary", {
    goal: "Peri-GH analgesia before mobility",
    bestFor: "Painful chronic stiffness limiting exercise",
    timing: "Before exercise or manual therapy",
    parameters: P.tensConventional,
    placementDescription: "Bracket the GH joint with one anterior and one posterior pad.",
    clinicalReason: "The two-pad sensory setup targets pain modulation while ROM and loading address function.",
    contraindications: ELEC_CI,
    markers: tens({ view: "anterior", x: 56, y: 31 }, { view: "posterior", x: 65, y: 41 }),
  }),
  E("Glenohumeral Osteoarthritis", PHASES.ROM, "IFC", "secondary", {
    goal: "Deep joint analgesia before mobilization",
    bestFor: "Deep GH pain that remains a barrier to mobility",
    timing: "Before manual therapy",
    parameters: P.ifcDeep,
    placementDescription: "Use four pads forming two diagonals through the GH joint, with anterior and posterior views shown together.",
    clinicalReason: "The explicit quadripolar field crosses the deep joint target rather than inheriting a superficial modality position.",
    contraindications: ELEC_CI,
    markers: ifc(
      { view: "anterior", x: 50, y: 26 },
      { view: "posterior", x: 67, y: 48 },
      { view: "posterior", x: 55, y: 33 },
      { view: "anterior", x: 66, y: 45 },
    ),
  }),
  E("Glenohumeral Osteoarthritis", PHASES.ROM, "Infrared Therapy", "secondary", {
    goal: "Superficial warm-up for chronic stiffness",
    bestFor: "Non-flaring OA with intact thermal sensation",
    timing: "Before exercise or manual therapy",
    parameters: P.infrared,
    placementDescription: "Direct the lamp toward the lateral GH region without contact, following manufacturer distance and output guidance.",
    clinicalReason: "A dedicated radiant field may improve comfort before mobility; it is not a deep-joint treatment claim.",
    contraindications: HEAT_CI,
    markers: infrared("lateral", 59, 42, 29, 18),
  }),
  E("Glenohumeral Osteoarthritis", PHASES.STR, "NMES / Russian", "secondary", {
    goal: "Deltoid / cuff activation",
    bestFor: "Inhibition due to chronic pain",
    timing: "Before exercise",
    parameters: P.nmes,
    placementDescription: "Over deltoid and posterior cuff.",
    clinicalReason: "Augments voluntary recruitment.",
    contraindications: ELEC_CI,
    markers: nmes(PT.ant.midDeltoidMP, PT.post.infraspinatus),
  }),
  E("Glenohumeral Osteoarthritis", PHASES.STR, "Faradic", "secondary", {
    goal: "Motor re-education of the deltoid-cuff force couple",
    bestFor: "Documented activation deficit in chronic OA",
    timing: "Before exercise",
    parameters: P.faradic,
    placementDescription: "Place one electrode over the middle deltoid motor point and the second over the posterior cuff muscle belly.",
    clinicalReason: "Both electrodes intentionally target motor tissue; the setup is not derived from a pain-modulation placement.",
    contraindications: ELEC_CI,
    markers: faradic({ view: "lateral", x: 67, y: 49 }, { view: "posterior", x: 48, y: 50 }),
  }),
  E("Glenohumeral Osteoarthritis", PHASES.FUNC, "Hot Pack", "avoid", {
    goal: "Symptom self-management",
    bestFor: "Home use for stiffness",
    timing: "Before activity",
    parameters: P.hotpack,
    placementDescription: "Drape over shoulder.",
    clinicalReason: "Adjunct only; activity is primary.",
    contraindications: HEAT_CI,
    markers: hot({ view: "posterior", x: 58, y: 42, label: "Hot Pack", type: "hotpack" }),
  }),

  // ============================================================
  // 7) ACROMIOCLAVICULAR OSTEOARTHRITIS
  // ============================================================
  E("Acromioclavicular Osteoarthritis", PHASES.PAIN, "TENS", "primary", {
    goal: "AC joint analgesia",
    bestFor: "Localized AC pain",
    timing: "Before exercise",
    parameters: P.tensConventional,
    placementDescription: "Small electrodes bracketing the AC joint.",
    clinicalReason: "Focused superficial analgesia over a superficial joint.",
    contraindications: ELEC_CI,
    // Tight bracket directly over the AC joint (clavicle side + acromion side)
    markers: tens(
      { view: "anterior", x: 47, y: 21, label: "A", type: "electrode" },
      { view: "anterior", x: 55, y: 24, label: "B", type: "electrode" },
    ),
  }),
  E("Acromioclavicular Osteoarthritis", PHASES.PAIN, "Cryotherapy", "primary", {
    goal: "Reduce local inflammation",
    bestFor: "AC joint flare",
    timing: "After exercise / end of session",
    parameters: P.cryo,
    placementDescription: "Small pack over AC joint.",
    clinicalReason: "Effective for superficial joint inflammation.",
    contraindications: COLD_CI,
    markers: cryo(PT.ant.acJoint),
  }),
  E("Acromioclavicular Osteoarthritis", PHASES.PAIN, "Therapeutic Ultrasound", "secondary", {
    goal: "Non-thermal treatment of a focal superficial AC joint target",
    bestFor: "Localized AC pain after screening, when an ultrasound adjunct is selected",
    timing: "Before exercise",
    parameters: P.usPulsedSuperficial,
    placementDescription: "Use a small moving head directly over the superficial AC joint line; keep the field small.",
    clinicalReason: "3 MHz pulsed ultrasound is specific to the superficial joint and avoids a heating goal in the pain phase.",
    contraindications: US_CI,
    markers: us({ view: "anterior", x: 51, y: 22 }, "acromioclavicular joint line"),
  }),
  E("Acromioclavicular Osteoarthritis", PHASES.PAIN, "Low Level Laser", "secondary", {
    goal: "Focal AC joint photobiomodulation",
    bestFor: "Three discrete tender points around a symptomatic AC joint",
    timing: "Before exercise",
    parameters: { ...P.laser, points: "3 explicit AC-joint-line points" },
    placementDescription: "Apply three focal points along the clavicular, central, and acromial aspects of the AC joint.",
    clinicalReason: "The laser points follow the superficial joint line and do not reuse ultrasound or cryotherapy geometry.",
    contraindications: LASER_CI,
    markers: lllt(
      { view: "anterior", x: 47, y: 21 },
      { view: "anterior", x: 51, y: 22 },
      { view: "anterior", x: 55, y: 24 },
    ),
  }),
  E("Acromioclavicular Osteoarthritis", PHASES.ROM, "Therapeutic Ultrasound", "secondary", {
    goal: "Superficial joint conditioning",
    bestFor: "Persistent AC joint irritability",
    timing: "Before manual therapy",
    parameters: { frequency: "3 MHz", intensity: "0.5–1.0 W/cm²", mode: "Pulsed 1:4", duration: "4–6 minutes" },
    placementDescription: "Small strokes directly over AC joint.",
    clinicalReason: "3 MHz suits superficial structures like the AC joint.",
    contraindications: US_CI,
    markers: us(PT.ant.acJoint),
  }),
  E("Acromioclavicular Osteoarthritis", PHASES.ROM, "Low Level Laser", "secondary", {
    goal: "AC joint analgesia and tissue support",
    bestFor: "Chronic AC OA with focal tenderness",
    timing: "Before manual therapy or exercise",
    parameters: P.laser,
    placementDescription: "Two–three tender points centered on the AC joint line.",
    clinicalReason: "Photobiomodulation over a superficial joint is well-tolerated and analgesic.",
    contraindications: LASER_CI,
    markers: lllt(PT.ant.acJoint, PT.ant.acromion, { view: "posterior", x: 52, y: 22, label: "L3", type: "laser" }),
  }),
  E("Acromioclavicular Osteoarthritis", PHASES.STR, "NMES / Russian", "secondary", {
    goal: "Scapular stabilizer activation",
    bestFor: "Chronic AC OA with scapular downward-rotation pattern",
    timing: "Before exercise",
    parameters: P.nmes,
    placementDescription: "Over middle / lower trapezius belly (avoid direct AC joint compression).",
    clinicalReason: "Improved scapular set off-loads the AC joint during overhead reach.",
    contraindications: ELEC_CI,
    markers: nmes(PT.post.scapularSpine, { view: "posterior", x: 42, y: 40, label: "Motor B", type: "nmes" }),
  }),
  E("Acromioclavicular Osteoarthritis", PHASES.STR, "Hot Pack", "avoid", {
    goal: "Warm-up if joint is not inflamed",
    bestFor: "Chronic, non-flaring AC OA before mobility work",
    timing: "Before manual therapy",
    parameters: P.hotpack,
    placementDescription: "Light drape over AC joint region.",
    clinicalReason: "Optional adjunct; not central. Skip in active AC joint flare.",
    contraindications: HEAT_CI,
    markers: hot(PT.ant.acJoint),
  }),
  E("Acromioclavicular Osteoarthritis", PHASES.FUNC, "Cryotherapy", "avoid", {
    goal: "Flare management",
    bestFor: "Post-loading flare only",
    timing: "After exercise",
    parameters: P.cryo,
    placementDescription: "Over AC joint.",
    clinicalReason: "Optional adjunct.",
    contraindications: COLD_CI,
    markers: cryo(PT.ant.acJoint),
  }),

  // ============================================================
  // 8) SHOULDER INSTABILITY
  // ============================================================
  E("Shoulder Instability", PHASES.PAIN, "Cryotherapy", "primary", {
    goal: "Reduce post-event swelling",
    bestFor: "After subluxation / dislocation reduction",
    timing: "End of session",
    parameters: P.cryo,
    placementDescription: "Conform pack to anterior and lateral shoulder.",
    clinicalReason: "Manages acute inflammatory response.",
    contraindications: COLD_CI,
    markers: cryo(PT.ant.antGH),
  }),
  E("Shoulder Instability", PHASES.PAIN, "TENS", "primary", {
    goal: "Analgesia for controlled motion",
    bestFor: "Pain limiting safe ROM",
    timing: "Before exercise",
    parameters: P.tensConventional,
    placementDescription: "Bracket painful anterior region.",
    clinicalReason: "Enables tolerated motion within stable range.",
    contraindications: ELEC_CI,
    // Bracket anterior capsule (most common direction of instability)
    markers: tens(PT.ant.coracoid, PT.ant.midDeltoidMP),
  }),
  E("Shoulder Instability", PHASES.ROM, "TENS", "secondary", {
    goal: "Pain control during guarded motion",
    bestFor: "Patient guarding limiting controlled ROM",
    timing: "Before manual therapy",
    parameters: P.tensConventional,
    placementDescription: "Bracket guarded region only.",
    clinicalReason: "Avoid heat over anterior capsule — do not increase laxity.",
    contraindications: ELEC_CI,
    markers: tens(PT.ant.antGH, PT.post.postGH),
  }),
  E("Shoulder Instability", PHASES.STR, "NMES / Russian", "primary", {
    goal: "Dynamic stabilizer activation",
    bestFor: "Cuff and scapular co-contraction training",
    timing: "Before / during exercise",
    parameters: P.russian,
    placementDescription: "Over infraspinatus and posterior deltoid.",
    clinicalReason: "Reinforces dynamic stability where capsule is insufficient.",
    contraindications: ELEC_CI,
    // Posterior dynamic stabilizers: infraspinatus + posterior deltoid motor points
    markers: nmes(PT.post.infraspinatus, PT.post.postDeltoidMP),
  }),
  E("Shoulder Instability", PHASES.STR, "Faradic", "secondary", {
    goal: "Surged stimulation for re-education",
    bestFor: "Early cuff re-education",
    timing: "Before exercise",
    parameters: P.faradic,
    placementDescription: "Over supraspinatus / infraspinatus motor points.",
    clinicalReason: "Surged current cues coordinated contraction.",
    contraindications: ELEC_CI,
    // Supraspinatus + infraspinatus motor points for cuff re-education
    markers: faradic(PT.post.supraspinatus, PT.post.infraspinatus),
  }),
  E("Shoulder Instability", PHASES.STR, "TENS", "secondary", {
    goal: "Symptom modulation around strengthening, not stabilization",
    bestFor: "Residual anterior shoulder pain that limits otherwise safe dynamic-stability exercise",
    timing: "Before exercise",
    parameters: P.tensConventional,
    placementDescription: "Bracket the symptomatic anterior-lateral shoulder with exactly two sensory pads while avoiding the axilla.",
    clinicalReason: "TENS may reduce pain enough to permit exercise but does not tighten the capsule or create mechanical stability.",
    contraindications: ELEC_CI,
    markers: tens({ view: "lateral", x: 51, y: 34 }, { view: "lateral", x: 68, y: 48 }),
  }),
  E("Shoulder Instability", PHASES.FUNC, "NMES / Russian", "secondary", {
    goal: "Activation during functional drills",
    bestFor: "Sport-specific stabilizer recruitment",
    timing: "During functional exercise",
    parameters: P.nmes,
    placementDescription: "Over infraspinatus / posterior deltoid during drills.",
    clinicalReason: "Augments stability cues during high-demand tasks.",
    contraindications: ELEC_CI,
    markers: nmes(PT.post.infraspinatus, PT.post.postDeltoidMP),
  }),

  // ---------- Faradic for the remaining diagnoses ----------
  // Faradic is motor-level stimulation like NMES (short surged pulses instead of
  // longer NMES pulses), so it uses the same motor points as the NMES entry for
  // each diagnosis. Shoulder evidence comes from NMES trials; direct Faradic
  // shoulder trials are lacking, so these stay below NMES in the ranking.
  // Biceps Tendinopathy is not included: motor stimulation of the biceps loads
  // the painful tendon (its NMES entry is "avoid").
  E("Shoulder Impingement Syndrome", PHASES.STR, "Faradic", "secondary", {
    goal: "Cuff re-education when inhibition limits active control",
    bestFor: "Weak or inhibited external rotators despite settled pain",
    timing: "Before exercise",
    parameters: P.faradic,
    placementDescription: "Over the infraspinatus belly (below the spine of the scapula) and the posterior deltoid motor point. Confirm the contraction by palpation.",
    clinicalReason: "Surged motor stimulation cues the inhibited cuff before active exercise; it supports exercise, it does not replace it.",
    contraindications: ELEC_CI,
    evidence: "Infraspinatus voluntary activation is reduced in subacromial pain and improves with pain relief and exercise (PMID 39971090). Adding NMES to exercise increased strength and external-rotation ROM and reduced activity/night pain, but did not improve the primary function score more than exercise alone (RCT, PMID 36095157). Evidence is from NMES; Faradic is used on the same principle with shorter surged pulses.",
    markers: faradic(PT.post.infraspinatus, PT.post.postDeltoidMP),
  }),
  E("Rotator Cuff Tendinopathy", PHASES.STR, "Faradic", "secondary", {
    goal: "Cuff activation before loading",
    bestFor: "Painful-inhibition weakness of the external rotators",
    timing: "Before exercise",
    parameters: P.faradic,
    placementDescription: "Over the infraspinatus belly and the posterior deltoid motor point. Keep intensity to a visible, pain-free contraction.",
    clinicalReason: "Primes the inhibited cuff so progressive tendon loading starts with better recruitment.",
    contraindications: ELEC_CI,
    evidence: "Infraspinatus voluntary activation is reduced in subacromial pain syndrome with positive impingement signs (PMID 39971090). In subacromial impingement, NMES added to exercise increased strength more than exercise alone (RCT, PMID 36095157). No trials specific to cuff tendinopathy; evidence is from NMES, and tendon loading exercise remains the main treatment.",
    markers: faradic(PT.post.infraspinatus, PT.post.postDeltoidMP),
  }),
  E("Rotator Cuff Tear", PHASES.STR, "Faradic", "secondary", {
    goal: "Cuff / deltoid re-education when medically cleared",
    bestFor: "Post-repair weakness or atrophy, within the surgeon's protocol",
    timing: "Before exercise",
    parameters: P.faradic,
    placementDescription: "Over the infraspinatus belly and the posterior deltoid motor point; only within the cleared range and with surgeon approval after repair.",
    clinicalReason: "Motor stimulation can augment external-rotation force and limit deltoid atrophy after repair; it is never used against a fresh repair without clearance.",
    contraindications: ELEC_CI,
    evidence: "After rotator cuff repair, NMES of the infraspinatus increased external-rotation force (PMID 18757763), home NMES improved early function and limited deltoid atrophy (RCT, PMID 40830452) and reduced deltoid atrophy (RCT, PMID 33330219). In non-operated full-thickness tears, NMES added to exercise did not improve function, pain or strength (RCT, PMID 40619923). Evidence is from NMES.",
    markers: faradic(PT.post.infraspinatus, PT.post.postDeltoidMP),
  }),
  E("Adhesive Capsulitis (Frozen Shoulder)", PHASES.STR, "Faradic", "secondary", {
    goal: "Deltoid / cuff activation as range returns",
    bestFor: "Disuse weakness once the painful freezing stage has settled",
    timing: "Before exercise",
    parameters: P.faradic,
    placementDescription: "Over the infraspinatus belly and the middle deltoid motor point.",
    clinicalReason: "Activates muscles weakened by disuse; it does not gain capsular range, which still comes from mobilisation and stretching.",
    contraindications: ELEC_CI,
    evidence: "No trials of motor stimulation in frozen shoulder were found; the only report used NMES for a spinal accessory nerve injury accompanying adhesive capsulitis (case report, PMID 11268158). Use for disuse weakness rests on general motor-stimulation principles — adjunct only.",
    markers: faradic(PT.post.infraspinatus, PT.ant.midDeltoidMP),
  }),
  E("Acromioclavicular Osteoarthritis", PHASES.STR, "Faradic", "secondary", {
    goal: "Scapular stabilizer activation",
    bestFor: "Chronic AC OA with a scapular downward-rotation pattern",
    timing: "Before exercise",
    parameters: P.faradic,
    placementDescription: "Over the middle / lower trapezius belly; avoid compressing the AC joint.",
    clinicalReason: "Cues scapular upward rotators so loading is shared away from the AC joint.",
    contraindications: ELEC_CI,
    evidence: "No direct trials in AC osteoarthritis. Use is based on general motor-stimulation principles for scapular muscle activation, as an adjunct to exercise only.",
    markers: faradic(PT.post.scapularSpine, { view: "posterior", x: 42, y: 40 }),
  }),
];

// ---------- Map diagnosis ID -> condition string used in library ----------
export const DIAGNOSIS_TO_CONDITION = {
  impingement:      "Shoulder Impingement Syndrome",
  "rc-tendinopathy":"Rotator Cuff Tendinopathy",
  "rc-tear":        "Rotator Cuff Tear",
  biceps:           "Biceps Tendinopathy",
  frozen:           "Adhesive Capsulitis (Frozen Shoulder)",
  "gh-oa":          "Glenohumeral Osteoarthritis",
  "ac-oa":          "Acromioclavicular Osteoarthritis",
  instability:      "Shoulder Instability",
};

export function validateShoulderPlacementLibrary(library = shoulderElectrotherapyLibrary) {
  const validViews = new Set(["anterior", "lateral", "posterior"]);
  const validTypes = new Set(["electrode", "ifc", "faradic", "nmes", "ultrasound", "laser", "hotpack", "cryo", "infrared"]);
  const issues = [];

  for (const entry of library) {
    if (!entry || typeof entry !== "object") {
      issues.push("Library contains a non-object entry.");
      continue;
    }
    if (/shockwave/i.test(String(entry.device ?? ""))) {
      issues.push(`Shockwave is not allowed in the shoulder placement library: ${entry.condition ?? "unknown condition"}.`);
    }
    if (!Array.isArray(entry.markers) || entry.markers.length === 0) {
      issues.push(`${entry.condition ?? "Unknown condition"} / ${entry.device ?? "unknown device"} has no placement markers.`);
      continue;
    }

    if (entry.device === "TENS" && entry.markers.length !== 2) {
      issues.push(`${entry.condition} TENS must have exactly 2 pads on one coherent teaching view.`);
    }
    if (entry.device === "IFC" && entry.markers.length !== 4) {
      issues.push(`${entry.condition} IFC must have exactly 4 pads.`);
    }
    if ((entry.device === "NMES / Russian" || entry.device === "Faradic") && entry.markers.length !== 2) {
      issues.push(`${entry.condition} ${entry.device} must have exactly 2 motor electrodes.`);
    }
    if (entry.device === "Therapeutic Ultrasound" && entry.markers.length < 1) {
      issues.push(`${entry.condition} ultrasound must include a treatment target.`);
    }
    if (entry.device === "Low Level Laser" && entry.markers.length < 2) {
      issues.push(`${entry.condition} laser should define multiple points.`);
    }
    if ((entry.device === "Hot Pack" || entry.device === "Cryotherapy") && entry.markers.length !== 1) {
      issues.push(`${entry.condition} ${entry.device} should have one coverage marker.`);
    }

    for (const marker of entry.markers) {
      if (!marker || typeof marker !== "object") {
        issues.push(`${entry.condition} contains an invalid marker definition.`);
        continue;
      }
      if (!validViews.has(marker.view)) {
        issues.push(`${entry.condition} marker has unsupported view: ${marker.view}.`);
      }
      if (!Number.isFinite(marker.x) || !Number.isFinite(marker.y) || marker.x < 0 || marker.x > 100 || marker.y < 0 || marker.y > 100) {
        issues.push(`${entry.condition} marker coordinates are outside the 0–100 range: ${JSON.stringify(marker)}.`);
      }
      if (marker.type && !validTypes.has(marker.type)) {
        issues.push(`${entry.condition} contains an undefined marker type: ${marker.type}.`);
      }
      if (!marker.type) {
        issues.push(`${entry.condition} contains a marker without a type.`);
      }
    }
  }

  const valid = issues.length === 0;
  if (import.meta.env?.DEV && !valid) {
    console.warn("Shoulder placement library validation failed:", issues);
  }

  return { valid, issues };
}

if (import.meta.env?.DEV) {
  const validation = validateShoulderPlacementLibrary();
  if (!validation.valid) {
    console.warn("Clinical placement library warnings:", validation.issues);
  }
}

// ---------- Map device names <-> internal device IDs ----------
export const DEVICE_TO_ID = {
  "TENS": "tens",
  "IFC": "ifc",
  "Faradic": "faradic",
  "NMES / Russian": "nmes",
  "Therapeutic Ultrasound": "ultrasound",
  "Low Level Laser": "laser",
  "Hot Pack": "hotpack",
  "Cryotherapy": "cryo",
  "Infrared Therapy": "infrared",
};

// Devices considered electrical (subject to pacemaker contraindication)
export const ELECTRICAL_DEVICES = new Set(["TENS", "IFC", "Faradic", "NMES / Russian"]);
// Devices considered thermal (heat) - extra caution with impaired sensation / acute flare
export const HEAT_DEVICES = new Set(["Hot Pack", "Therapeutic Ultrasound", "Infrared Therapy"]);
