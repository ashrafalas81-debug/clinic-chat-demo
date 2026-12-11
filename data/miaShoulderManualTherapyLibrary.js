// Medical Intelligence Academy — Advanced Shoulder Manual Therapy Library
// Created by Dr Ashraf Alaa Mostafa
// Source of truth: MIA Advanced Manual Therapy Visual Library (25 core shoulder techniques)
// All clinical content extracted verbatim from the source document — no invented data.

export const MIA_MANUAL_STAGES = [
  "Stage 1 — Pain Relief, Inflammation Control & Inhibition",
  "Stage 2 — Range of Motion Restoration & Capsular Stretching",
  "Stage 3 — Advanced Dynamic Combined Techniques",
];

const S1 = "Stage 1 — Pain Relief, Inflammation Control & Inhibition";
const S2 = "Stage 2 — Range of Motion Restoration & Capsular Stretching";
const S3 = "Stage 3 — Advanced Dynamic Combined Techniques";

// Reused by the ManualTab to match techniques to the currently selected diagnosis.
// Case-insensitive substring match against each technique's targetPathologies.
export const MANUAL_DIAGNOSIS_KEYWORDS = {
  "Shoulder Impingement":       ["impingement", "subacromial"],
  "Rotator Cuff Tendinopathy":  ["rotator cuff tendinopathy", "cuff tendinopathy", "supraspinatus tendinopathy", "supraspinatus tendinosis"],
  "Rotator Cuff Tear":          ["rotator cuff tear", "rotator cuff repair", "post-op cuff", "cuff repair"],
  "Biceps Tendinopathy":        ["biceps", "bicipital", "long head of biceps", "slap"],
  "Frozen Shoulder":            ["frozen shoulder", "adhesive capsulitis"],
  "Glenohumeral OA":            ["glenohumeral oa", "glenohumeral osteoarthritis", "gh oa", "gh osteoarthritis"],
  "AC Osteoarthritis":          ["acromioclavicular", "ac joint", "ac osteoarthritis", "ac oa"],
  "Shoulder Instability":       ["instability"],
  "Scapular Dyskinesis":        ["scapular dyskinesis", "postural kyphosis", "postural dysfunction"],
  "GIRD":                       ["gird", "glenohumeral internal rotation deficit"],
};

// Curated protocol matrix for the eight diagnoses available in the Shoulder module.
// Codes are deliberately stage-specific: a technique can never leak into another stage.
// Supporting techniques are included only when they serve that diagnosis clinically.
export const MANUAL_PROTOCOL_CODES = {
  impingement: {
    [S1]: ["MAN-01", "MAN-02", "MAN-03", "MAN-04", "MAN-05", "MAN-06"],
    [S2]: ["MAN-11", "MAN-14", "MAN-15"],
    [S3]: ["MAN-16", "MAN-18", "MAN-19", "MAN-21", "MAN-25"],
  },
  "rc-tendinopathy": {
    [S1]: ["MAN-01", "MAN-02", "MAN-03", "MAN-04", "MAN-05", "MAN-06"],
    [S2]: ["MAN-13", "MAN-14", "MAN-15"],
    [S3]: ["MAN-16", "MAN-18", "MAN-22", "MAN-25"],
  },
  "rc-tear": {
    [S1]: ["MAN-01", "MAN-03", "MAN-04", "MAN-06"],
    [S2]: ["MAN-12", "MAN-14", "MAN-15"],
    [S3]: ["MAN-18", "MAN-20", "MAN-22"],
  },
  biceps: {
    [S1]: ["MAN-01", "MAN-03", "MAN-04", "MAN-06"],
    [S2]: ["MAN-11", "MAN-14", "MAN-15"],
    [S3]: ["MAN-16", "MAN-18", "MAN-21"],
  },
  frozen: {
    [S1]: ["MAN-01", "MAN-02", "MAN-03", "MAN-04", "MAN-06"],
    [S2]: ["MAN-08", "MAN-09", "MAN-10", "MAN-11", "MAN-12"],
    [S3]: ["MAN-17", "MAN-19", "MAN-20", "MAN-23", "MAN-25"],
  },
  "gh-oa": {
    [S1]: ["MAN-01", "MAN-02", "MAN-03", "MAN-04", "MAN-06"],
    [S2]: ["MAN-09", "MAN-10", "MAN-11", "MAN-12"],
    [S3]: ["MAN-17", "MAN-19", "MAN-20", "MAN-25"],
  },
  "ac-oa": {
    [S1]: ["MAN-03", "MAN-04", "MAN-06", "MAN-07"],
    [S2]: ["MAN-12", "MAN-14", "MAN-15"],
    [S3]: ["MAN-18", "MAN-22", "MAN-24"],
  },
  instability: {
    [S1]: ["MAN-03", "MAN-04", "MAN-06"],
    [S2]: ["MAN-12", "MAN-14"],
    [S3]: ["MAN-18", "MAN-20", "MAN-22"],
  },
};

// The most diagnosis-specific choices inside each curated stage.
// Any curated code not listed here is shown as Supportive, never as filler.
export const MANUAL_PRIMARY_CODES = {
  impingement: {
    [S1]: ["MAN-02", "MAN-05", "MAN-06"],
    [S2]: ["MAN-11", "MAN-14"],
    [S3]: ["MAN-16", "MAN-18"],
  },
  "rc-tendinopathy": {
    [S1]: ["MAN-01", "MAN-02", "MAN-05"],
    [S2]: ["MAN-13", "MAN-15"],
    [S3]: ["MAN-16", "MAN-22"],
  },
  "rc-tear": {
    [S1]: ["MAN-01", "MAN-03"],
    [S2]: ["MAN-12", "MAN-14"],
    [S3]: ["MAN-18", "MAN-22"],
  },
  biceps: {
    [S1]: ["MAN-01", "MAN-06"],
    [S2]: ["MAN-14", "MAN-15"],
    [S3]: ["MAN-16", "MAN-21"],
  },
  frozen: {
    [S1]: ["MAN-01", "MAN-03"],
    [S2]: ["MAN-08", "MAN-09", "MAN-10"],
    [S3]: ["MAN-17", "MAN-19", "MAN-25"],
  },
  "gh-oa": {
    [S1]: ["MAN-01", "MAN-03"],
    [S2]: ["MAN-09", "MAN-10"],
    [S3]: ["MAN-17", "MAN-19"],
  },
  "ac-oa": {
    [S1]: ["MAN-07", "MAN-03"],
    [S2]: ["MAN-12", "MAN-14"],
    [S3]: ["MAN-18", "MAN-24"],
  },
  instability: {
    [S1]: ["MAN-03", "MAN-04"],
    [S2]: ["MAN-12", "MAN-14"],
    [S3]: ["MAN-20", "MAN-22"],
  },
};

const tg = (c) => `https://t.me/miaptassistant_bot?start=${c}`;

// Codes that have a second (alternative) demonstration video in the storage channel.
// Kept in sync with MANUAL_MESSAGE_IDS in src/routes/api/public/telegram/webhook.ts.
const MANUAL_ALT_CODES = new Set([
  "MAN-02", "MAN-05", "MAN-09", "MAN-10", "MAN-13",
  "MAN-15", "MAN-16", "MAN-17", "MAN-18", "MAN-19",
]);

const _rawManualLibrary = [
  {
    code: "MAN-01",
    name: "Glenohumeral Longitudinal Distraction (Maitland Grade I/II)",
    stage: S1,
    targetStructures: "Glenohumeral joint capsule, intra-articular space.",
    targetPathologies: ["Acute Frozen Shoulder", "Acute Rotator Cuff Tendinopathy", "Advanced Glenohumeral OA"],
    whenToInitiate: "Day 1 of severe acute pain/inflammation where active movement is impossible.",
    dosageAndRepetitions: "3 sets × 60-second oscillations (Frequency: 2 Hz / 120 beats per minute).",
    clinicalBenefit: "Stimulates Type I and II mechanoreceptors to block nociceptive pain pathways (Pain Gating Mechanism).",
    precautionsAndContraindications: "Contraindicated in acute joint infection, malignancy, or recent unhealed fractures.",
    safetyLevel: "Standard",
    telegramCode: "MAN-01",
    telegramVideoLink: tg("MAN-01"),
  },
  {
    code: "MAN-02",
    name: "Glenohumeral Inferior Glide in Resting Position (Maitland Grade I/II)",
    stage: S1,
    targetStructures: "Superior glenohumeral ligament, coracohumeral ligament, subacromial bursa.",
    targetPathologies: ["Subacromial Impingement Syndrome", "Acute Supraspinatus Tendinopathy"],
    whenToInitiate: "Early acute phase when pain is triggered by early abduction attempts.",
    dosageAndRepetitions: "4 sets × 45-second gentle oscillations.",
    clinicalBenefit: "Temporarily depresses the humeral head to clear the subacromial space and reduce mechanical bursal irritation.",
    precautionsAndContraindications: "Avoid excessive force; ensure the arm remains in the loose-packed position (55° abduction, 30° horizontal adduction).",
    safetyLevel: "Standard",
    telegramCode: "MAN-02",
    telegramVideoLink: tg("MAN-02"),
  },
  {
    code: "MAN-03",
    name: "Passive Scapulothoracic Gliding for Muscle Inhibition",
    stage: S1,
    targetStructures: "Trapezius (Upper/Middle), Levator Scapulae, Rhomboids.",
    targetPathologies: ["Scapular Dyskinesis with severe guarding", "Acute Shoulder Pain"],
    whenToInitiate: "Acute phase when the periscapular muscles are locked in a protective spasm.",
    dosageAndRepetitions: "3 sets × 15 passive rotations/glides in all directions.",
    clinicalBenefit: "Provides a neurological reset to hypertonic protective muscles, breaking the pain-spasm-pain cycle.",
    precautionsAndContraindications: "Do not dig fingers aggressively under the medial border if the patient is highly irritable.",
    safetyLevel: "Standard",
    telegramCode: "MAN-03",
    telegramVideoLink: tg("MAN-03"),
  },
  {
    code: "MAN-04",
    name: "Post-Isometric Relaxation (PIR) for Upper Trapezius Hypertonicity",
    stage: S1,
    targetStructures: "Upper Trapezius muscle fibers.",
    targetPathologies: ["Subacromial Impingement", "Postural induced Shoulder Pain"],
    whenToInitiate: "Subacute or late acute phase when protective shrugging limits arm elevation.",
    dosageAndRepetitions: "5 repetitions (7-second contraction at 10% MVC, followed by 20-second passive stretch).",
    clinicalBenefit: "Utilizes autogenic inhibition via Golgi tendon organs to instantly lengthen and relax the upper trapezius.",
    precautionsAndContraindications: "Patient must NOT contract forcefully; heavy resistance will provoke acute tendon irritation.",
    safetyLevel: "Standard",
    telegramCode: "MAN-04",
    telegramVideoLink: tg("MAN-04"),
  },
  {
    code: "MAN-05",
    name: "Ischemic Compression / Trigger Point Release for Infraspinatus",
    stage: S1,
    targetStructures: "Infraspinatus muscle belly (Posterior rotator cuff).",
    targetPathologies: ["Rotator Cuff Tendinopathy", "Chronic Subacromial Impingement"],
    whenToInitiate: "When localized, referred pain patterns are palpated in the posterior shoulder during the early stages.",
    dosageAndRepetitions: "Hold steady pressure for 30 to 90 seconds until a release or pain reduction (from 8/10 to 3/10) is felt.",
    clinicalBenefit: "Blanched ischemia followed by hyperemia flushes out metabolic waste products from the chronic myofascial knot.",
    precautionsAndContraindications: "Avoid direct pressure if the patient feels paresthesia or numbness (neural structures).",
    safetyLevel: "Standard",
    telegramCode: "MAN-05",
    telegramVideoLink: tg("MAN-05"),
  },
  {
    code: "MAN-06",
    name: "Myofascial Release (MFR) for Pectoralis Major (Clavicular Head)",
    stage: S1,
    targetStructures: "Pectoralis Major fascial sheath.",
    targetPathologies: ["Rounded Shoulders", "Subacromial Impingement Syndrome"],
    whenToInitiate: "Late acute or early subacute stage when anterior tightness locks the humerus in internal rotation.",
    dosageAndRepetitions: "3 long sustained strokes lasting 1–2 minutes each.",
    clinicalBenefit: "Releases cross-links in the fascia to promote chest opening and normalized scapular retraction.",
    precautionsAndContraindications: "Respect patient comfort; avoid slipping into the axillary lymph node region.",
    safetyLevel: "Standard",
    telegramCode: "MAN-06",
    telegramVideoLink: tg("MAN-06"),
  },
  {
    code: "MAN-07",
    name: "Acromioclavicular (AC) Joint Gentle Anterior-Posterior Micro-Glides",
    stage: S1,
    targetStructures: "Superior/Inferior Acromioclavicular ligaments.",
    targetPathologies: ["Acromioclavicular (AC) Joint Sprain (Grade I/II)"],
    whenToInitiate: "Early subacute phase after acute bruising has settled, to manage localized joint line stiffness.",
    dosageAndRepetitions: "3 sets × 30 seconds of gentle, small amplitude oscillations.",
    clinicalBenefit: "Restores small accessory joint play necessary for pain-free end-range overhead reaching.",
    precautionsAndContraindications: "Strictly contraindicated in Grade III/IV/V AC joint dislocations or complete ligamentous ruptures.",
    safetyLevel: "Standard",
    telegramCode: "MAN-07",
    telegramVideoLink: tg("MAN-07"),
  },
  {
    code: "MAN-08",
    name: "Glenohumeral Posterior Glide in 90° Flexion (Maitland Grade III/IV)",
    stage: S2,
    targetStructures: "Posterior glenohumeral joint capsule.",
    targetPathologies: ["Adhesive Capsulitis (Stiff Phase)", "GIRD in athletes (Glenohumeral Internal Rotation Deficit)"],
    whenToInitiate: "Subacute/Stiff phase when pain occurs ONLY at the end of the restricted range.",
    dosageAndRepetitions: "3 sets × 60 seconds of deep, sustained oscillations pushing into the plastic barrier.",
    clinicalBenefit: "Stretches the posterior capsule, directly restoring lost Flexion and Internal Rotation ranges.",
    precautionsAndContraindications: "Absolute contraindication for patients with a clinical history of Posterior Shoulder Instability.",
    safetyLevel: "Standard",
    telegramCode: "MAN-08",
    telegramVideoLink: tg("MAN-08"),
  },
  {
    code: "MAN-09",
    name: "Glenohumeral Anterior Glide in Abduction (Maitland Grade III/IV)",
    stage: S2,
    targetStructures: "Anterior glenohumeral joint capsule, inferior glenohumeral ligament (IGHLE).",
    targetPathologies: ["Adhesive Capsulitis (Stiff Phase)", "Glenohumeral Osteoarthritis"],
    whenToInitiate: "Mid-rehab phase when the patient is stuck with severe limitation in active/passive External Rotation.",
    dosageAndRepetitions: "3 sets × 45 seconds of controlled end-range stretching oscillations.",
    clinicalBenefit: "Mechanically deforms the anterior capsule structures, yielding immediate gains in External Rotation and Extension.",
    precautionsAndContraindications: "Strictly contraindicated in cases of Anterior Shoulder Instability or prior anterior dislocations.",
    safetyLevel: "Standard",
    telegramCode: "MAN-09",
    telegramVideoLink: tg("MAN-09"),
  },
  {
    code: "MAN-10",
    name: "Glenohumeral Joint Lateral Distraction (Kaltenborn Grade III)",
    stage: S2,
    targetStructures: "Global glenohumeral capsule (anterior, posterior, and inferior walls).",
    targetPathologies: ["True Adhesive Capsulitis (Frozen Shoulder)", "Advanced Glenohumeral OA"],
    whenToInitiate: "Stiff phase when all anatomical motions are uniformly restricted (Capsular Pattern).",
    dosageAndRepetitions: "3 sets of 15-second sustained static holds at the end-range barrier.",
    clinicalBenefit: "Applies an even, multi-directional stretch across the entire joint capsule to loosen dense arthrofibrosis.",
    precautionsAndContraindications: "Requires proper hand placement directly inside the axilla; avoid compression of the brachial plexus.",
    safetyLevel: "Standard",
    telegramCode: "MAN-10",
    telegramVideoLink: tg("MAN-10"),
  },
  {
    code: "MAN-11",
    name: "Glenohumeral Inferior Glide at End-Range Abduction (Maitland Grade III/IV)",
    stage: S2,
    targetStructures: "Inferior glenohumeral capsule axillary pouch.",
    targetPathologies: ["Adhesive Capsulitis (Frozen Shoulder)", "Chronic Subacromial Impingement"],
    whenToInitiate: "When the patient reaches 90° of abduction but cannot progress further due to mechanical capsular locking.",
    dosageAndRepetitions: "4 sets × 45 seconds of deep, end range oscillations.",
    clinicalBenefit: "Stretches the axillary pouch of the joint capsule, allowing the humeral head to glide downward so the arm can clear overhead.",
    precautionsAndContraindications: "Ensure no subacromial pinching is produced during the set.",
    safetyLevel: "Standard",
    telegramCode: "MAN-11",
    telegramVideoLink: tg("MAN-11"),
  },
  {
    code: "MAN-12",
    name: "Scapular Distraction / Medial Border Mobilization",
    stage: S2,
    targetStructures: "Subscapularis muscle fascia, Serratus Anterior fascial interface.",
    targetPathologies: ["Frozen Shoulder", "Severe Postural Kyphosis with restricted scapular mobility"],
    whenToInitiate: "Subacute stage when the scapula is physically adhered to the rib cage.",
    dosageAndRepetitions: "3 sets × 10 rhythmic lifts/scoops under the medial border.",
    clinicalBenefit: "Severs fascial adhesions between the anterior scapula and chest wall, restoring normal scapulothoracic excursion.",
    precautionsAndContraindications: "Ensure clinician's fingernails are trimmed short to prevent intense tissue pinching.",
    safetyLevel: "Standard",
    telegramCode: "MAN-12",
    telegramVideoLink: tg("MAN-12"),
  },
  {
    code: "MAN-13",
    name: "Deep Transverse Friction Massage (DTFM) for Supraspinatus Tendon",
    stage: S2,
    targetStructures: "Supraspinatus tendon insertion site (Greater tubercle of the humerus).",
    targetPathologies: ["Chronic Supraspinatus Tendinopathy", "Supraspinatus Tendinosis"],
    whenToInitiate: "Chronic stage when degenerative scar tissue or tendinosis limits pain-free shoulder arcs.",
    dosageAndRepetitions: "Applied for 10 minutes continuously, 2–3 times per week.",
    clinicalBenefit: "Induces traumatic hyperemia, breaks down random scar cross-links, and triggers tenocyte collagen remodeling.",
    precautionsAndContraindications: "Completely contraindicated in acute calcific tendinitis, bursitis, or active systemic inflammatory diseases.",
    safetyLevel: "Standard",
    telegramCode: "MAN-13",
    telegramVideoLink: tg("MAN-13"),
  },
  {
    code: "MAN-14",
    name: "Myofascial Release (MFR) for Pectoralis Minor Isolation",
    stage: S2,
    targetStructures: "Pectoralis Minor muscle belly and its insertion on the coracoid process.",
    targetPathologies: ["Subacromial Impingement Syndrome", "Scapular Dyskinesis (Anterior Tilting)"],
    whenToInitiate: "When structural shortness of the pec minor keeps the scapula persistently tipped forward, closing the subacromial space.",
    dosageAndRepetitions: "3 sets × 60-second deep sustained tissue lengthening strokes.",
    clinicalBenefit: "Lengthens the pec minor to restore posterior scapular tilting and external rotation during arm elevation.",
    precautionsAndContraindications: "Exercise caution due to close anatomical proximity to the neurovascular coracoid bundle.",
    safetyLevel: "Standard",
    telegramCode: "MAN-14",
    telegramVideoLink: tg("MAN-14"),
  },
  {
    code: "MAN-15",
    name: "Posterior Capsule Self-Mobilization via Therapist Guidance",
    stage: S2,
    targetStructures: "Posterior glenohumeral capsule, infraspinatus tendon.",
    targetPathologies: ["GIRD", "Rotator Cuff Tendinopathy", "Subacromial Impingement"],
    whenToInitiate: "Subacute phase to teach the patient how to maintain structural joint mobility independently.",
    dosageAndRepetitions: "3 sets of 30-second sustained holds under manual alignment monitoring.",
    clinicalBenefit: "Reinforces structural gains made by the therapist's passive manual glides.",
    precautionsAndContraindications: "Do not let the patient roll their body backward; must stay strictly sideways.",
    safetyLevel: "Standard",
    telegramCode: "MAN-15",
    telegramVideoLink: tg("MAN-15"),
  },
  {
    code: "MAN-16",
    name: "Mobilization With Movement (MWM) for Shoulder Abduction (Mulligan Concept)",
    stage: S3,
    targetStructures: "Glenohumeral joint interface, subacromial structures.",
    targetPathologies: ["Subacromial Impingement Syndrome", "Rotator Cuff Tendinopathy"],
    whenToInitiate: "Late subacute/chronic phase when a painful arc persists between 60° and 120° of active motion.",
    dosageAndRepetitions: "3 sets × 10 repetitions (Sustained glide throughout active movement).",
    clinicalBenefit: "Dynamically corrects positional faults of the humeral head, enabling immediate, pain-free active abduction.",
    precautionsAndContraindications: "Must be 100% pain-free. If pain is felt, change the glide angle or stop.",
    safetyLevel: "Standard",
    telegramCode: "MAN-16",
    telegramVideoLink: tg("MAN-16"),
  },
  {
    code: "MAN-17",
    name: "MWM for Internal Rotation / Hand-Behind-Back (Mulligan Concept)",
    stage: S3,
    targetStructures: "Inferior-posterior capsule complex.",
    targetPathologies: ["Chronic Frozen Shoulder", "Resolving Rotator Cuff Tendinopathy"],
    whenToInitiate: "Advanced stage when the patient can lift their arm up but lacks full internal rotation to reach their lower back.",
    dosageAndRepetitions: "3 sets × 10 reps using a mobilization belt for assistance.",
    clinicalBenefit: "Restores functional hand-behind-back mobility by providing a pain-free passive glide during active internal rotation.",
    precautionsAndContraindications: "Avoid snapping or sharp pull motions at end-range.",
    safetyLevel: "Standard",
    telegramCode: "MAN-17",
    telegramVideoLink: tg("MAN-17"),
  },
  {
    code: "MAN-18",
    name: "Combined Scapular and Humeral MWM for Elevation",
    stage: S3,
    targetStructures: "Glenohumeral and Scapulothoracic joints concurrently.",
    targetPathologies: ["Subacromial Impingement Syndrome", "Scapular Dyskinesis", "Postural Dysfunction"],
    whenToInitiate: "Late stage when individual joint glides fail to fully correct the faulty scapulohumeral rhythm during active movement.",
    dosageAndRepetitions: "3 sets × 8 repetitions.",
    clinicalBenefit: "Synchronizes the mechanical alignment of both the humerus and scapula, restoring normal rhythm.",
    precautionsAndContraindications: "Requires high clinician coordination to maintain dual vectors simultaneously.",
    safetyLevel: "Standard",
    telegramCode: "MAN-18",
    telegramVideoLink: tg("MAN-18"),
  },
  {
    code: "MAN-19",
    name: "Contract-Relax PNF Technique (D2 Extension Pattern) for Flexion ROM",
    stage: S3,
    targetStructures: "Latissimus Dorsi, Teres Major, Posterior Deltoid.",
    targetPathologies: ["Adhesive Capsulitis (Late Phase)", "Chronic Subacromial Impingement"],
    whenToInitiate: "Advanced phase when structural muscle shortening resists terminal passive flexion stretches.",
    dosageAndRepetitions: "4 reps (5-second isometric push into extension, followed by 30-second passive stretch into flexion).",
    clinicalBenefit: "Utilizes PNF neuro-facilitation to bypass muscle spindle resistance, gaining rapid terminal range.",
    precautionsAndContraindications: "Contraindicated if the patient has acute muscular or tendon strains.",
    safetyLevel: "Standard",
    telegramCode: "MAN-19",
    telegramVideoLink: tg("MAN-19"),
  },
  {
    code: "MAN-20",
    name: "Agonist Contract PNF Technique for Terminal External Rotation",
    stage: S3,
    targetStructures: "Subscapularis muscle (Inhibition), Infraspinatus/Teres minor (Activation).",
    targetPathologies: ["Frozen Shoulder (Late Stage)", "Recurrent Shoulder Instability (Late Stage)"],
    whenToInitiate: "Late stage rehabilitation to build active neurological control over newly acquired external rotation.",
    dosageAndRepetitions: "3 sets × 8 repetitions.",
    clinicalBenefit: "Utilizes reciprocal inhibition; actively contracting the external rotators forces the tight subscapularis to relax.",
    precautionsAndContraindications: "Ensure the movement does not cause anterior subluxation in instability cases.",
    safetyLevel: "Standard",
    telegramCode: "MAN-20",
    telegramVideoLink: tg("MAN-20"),
  },
  {
    code: "MAN-21",
    name: "Repeated Shoulder Extension with Manual Overpressure (McKenzie MDT)",
    stage: S3,
    targetStructures: "Glenohumeral internal joint mechanics.",
    targetPathologies: ["Shoulder Joint Mechanical Derangement", "Chronic Impingement"],
    whenToInitiate: "When the clinical evaluation indicates a clear directional preference for extension to reduce symptoms.",
    dosageAndRepetitions: "5 sets × 10 repeated movements into end-range extension with manual overpressure.",
    clinicalBenefit: "Rapidly reduces internal joint derangement and centralizes/abolishes localized shoulder pain.",
    precautionsAndContraindications: "Discontinue immediately if symptoms peripheralize or worsen after the sets.",
    safetyLevel: "Standard",
    telegramCode: "MAN-21",
    telegramVideoLink: tg("MAN-21"),
  },
  {
    code: "MAN-22",
    name: "PNF D2 Flexion Diagonal Pattern with Manual Resistance",
    stage: S3,
    targetStructures: "Rotator cuff, Scapular stabilizers, Deltoid complex.",
    targetPathologies: ["Shoulder Instability", "Post-traumatic Weakness", "Rotator Cuff Tendinopathy (Late Stage)"],
    whenToInitiate: "Advanced strength and conditioning stage for athletes preparing to return to overhead sports.",
    dosageAndRepetitions: "3 sets × 10 fluid diagonal sweeps against manual resistance.",
    clinicalBenefit: "Trains the shoulder complex in multi-planar rotational movements, mimicking throwing and overhead activities.",
    precautionsAndContraindications: "Therapist must match the patient's force smoothly; avoid sudden changes in resistance.",
    safetyLevel: "Standard",
    telegramCode: "MAN-22",
    telegramVideoLink: tg("MAN-22"),
  },
  {
    code: "MAN-23",
    name: "Glenohumeral High-Velocity Low-Amplitude Thrust Manipulation (HVLA)",
    stage: S3,
    targetStructures: "Glenohumeral inferior capsular adhesions.",
    targetPathologies: ["Chronic, Non-irritable Refractory Frozen Shoulder (Stiffness Phase Only)"],
    whenToInitiate: "When progress plateaus during the chronic phase and dense fibrotic adhesions resist traditional stretching.",
    dosageAndRepetitions: "Applied as a single, rapid thrust at the absolute edge of the restrictive barrier.",
    clinicalBenefit: "Mechanically breaks dense, thick capsular adhesions and resets joint mechanoreceptor sensitivity.",
    precautionsAndContraindications: "Advanced skill required. Completely contraindicated in osteoporosis, joint instability, acute inflammation, or fractures.",
    safetyLevel: "Advanced — Clinician Only",
    telegramCode: "MAN-23",
    telegramVideoLink: tg("MAN-23"),
    isHVLA: true,
  },
  {
    code: "MAN-24",
    name: "Acromioclavicular (AC) Joint High-Velocity Low-Amplitude (HVLA) Manipulation",
    stage: S3,
    targetStructures: "Acromioclavicular joint capsule.",
    targetPathologies: ["Chronic Acromioclavicular Joint Pain / Positional Faults"],
    whenToInitiate: "Late chronic stage when residual localized joint stiffness limits terminal overhead locking.",
    dosageAndRepetitions: "Single, precise, high-speed downward thrust on the distal clavicle.",
    clinicalBenefit: "Instantly improves accessory alignment and restores mechanical joint play to the AC interface.",
    precautionsAndContraindications: "Contraindicated if there is any evidence of current ligamentous laxity or unstable AC joint sprains.",
    safetyLevel: "Advanced — Clinician Only",
    telegramCode: "MAN-24",
    telegramVideoLink: tg("MAN-24"),
    isHVLA: true,
  },
  {
    code: "MAN-25",
    name: "Muscle Energy Technique (MET) for Subscapularis Elongation",
    stage: S3,
    targetStructures: "Subscapularis muscle belly.",
    targetPathologies: ["Adhesive Capsulitis", "Chronic Subacromial Impingement"],
    whenToInitiate: "Late subacute or chronic phase to address internal rotation contractures blocking external rotation.",
    dosageAndRepetitions: "4 repetitions (Isometric internal rotation contraction for 7 seconds at 20% effort, followed by passive external rotation stretch).",
    clinicalBenefit: "Relaxes the subscapularis via post-isometric relaxation, allowing immediate gains in external rotation range.",
    precautionsAndContraindications: "Stop if the passive stretching phase causes anterior shoulder pain or pinching.",
    safetyLevel: "Standard",
    telegramCode: "MAN-25",
    telegramVideoLink: tg("MAN-25"),
  },
  // ============================================================
  // Extension pack — dedicated coverage for under-served diagnoses
  // (Rotator Cuff Tear, Biceps Tendinopathy, AC OA, GH OA, Instability)
  // ============================================================
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
];

export const miaShoulderManualTherapyLibrary = _rawManualLibrary.map((m) => {
  const hasAlt = MANUAL_ALT_CODES.has(m.code);
  const videoLinks = hasAlt
    ? [
        { label: "Recommended Demonstration", url: tg(m.telegramCode), icon: "⭐" },
        { label: "Alternative Demonstration", url: tg(`${m.telegramCode}-ALT`), icon: "🎥" },
      ]
    : [{ label: "Watch Technique", url: tg(m.telegramCode), icon: "▶" }];
  return { ...m, videoLinks };
});