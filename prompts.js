// Prompt construction for the demo chat. Ported from
// src/lib/clinic-chat/prompts.ts (PR #45). The case brief and the catalogue are
// the only facts the model gets; everything it recommends comes from them.
import { buildClinicCatalog } from "./catalog.js";

function bmi(weightKg, heightCm) {
  if (!weightKg || !heightCm) return null;
  const m = heightCm / 100;
  if (!Number.isFinite(m) || m <= 0) return null;
  return (weightKg / (m * m)).toFixed(1);
}

function yesNo(value) {
  return value ? "نعم" : "لا";
}

/** A compact, identifier-free summary of what the student filled in. */
export function buildCaseBrief(input) {
  const p = input.profile ?? {};
  const rows = [];
  rows.push(`التشخيص المختار: ${input.diagnosisName || input.diagnosisId}`);
  if (p.secondaryDiagnosisId) rows.push(`تشخيص ثانٍ مسجّل: ${p.secondaryDiagnosisId}`);
  if (input.regionName) rows.push(`المنطقة: ${input.regionName}`);
  rows.push(`العمر: ${p.age ?? "غير مسجّل"} · الجنس: ${p.gender ?? "غير مسجّل"}`);
  if (p.occupation) rows.push(`الوظيفة: ${p.occupation}`);
  if (p.activityDetails) rows.push(`النشاط/الرياضة: ${p.activityDetails}`);
  const bmiValue = bmi(p.weightKg, p.heightCm);
  if (p.weightKg || p.heightCm)
    rows.push(
      `الوزن/الطول: ${p.weightKg ?? "?"} كجم / ${p.heightCm ?? "?"} سم${
        bmiValue ? ` (BMI ${bmiValue})` : ""
      }${p.muscularBuild ? " — الطالب سجّل إن الوزن عضل مش دهون" : ""}`,
    );
  if (p.mainComplaint) rows.push(`الشكوى الرئيسية: ${p.mainComplaint}`);
  if (p.consultationNotes) rows.push(`ملاحظات الطالب من الفحص: ${p.consultationNotes}`);
  if (p.studentProtocol) rows.push(`البروتوكول اللي الطالب كتبه:\n${p.studentProtocol}`);
  rows.push(
    `درجة الألم: ${p.painScore ?? "?"}/10 · المرحلة: ${p.stage ?? "?"} · الاستفزاز (irritability): ${
      p.irritability ?? "?"
    }`,
  );
  rows.push(
    `الهدف الأساسي: ${p.goal ?? "?"}${p.extraGoals && p.extraGoals.length ? ` + ${p.extraGoals.join(" + ")}` : ""} · القيد الأساسي: ${
      p.limitation ?? "?"
    }`,
  );
  if (p.devices && p.devices.length) rows.push(`الأجهزة اللي الطالب مختارها: ${p.devices.join(", ")}`);
  if (p.contraindications && p.contraindications.length)
    rows.push(`احتياطات مسجّلة: ${p.contraindications.join(" · ")}`);
  if (p.calcificationStatus) rows.push(`تكلس: ${p.calcificationStatus}`);
  if (typeof p.plannedSessions === "number") rows.push(`عدد الجلسات المخطط: ${p.plannedSessions}`);
  rows.push(`عضلي/رياضي: ${yesNo(p.muscularBuild)}`);
  if (p.medications && p.medications.trim())
    rows.push(`الأدوية الحالية (كما كتبها الطالب): ${p.medications.trim()}`);

  const reports = (p.reports ?? []).filter((r) => (r.text ?? "").trim());
  if (reports.length) {
    rows.push("\nالتقارير والمرفقات اللي الطالب اعتمدها:");
    for (const r of reports.slice(0, 8)) {
      rows.push(`- [${r.kind}] ${r.filename}: ${(r.text ?? "").replace(/\s+/g, " ").slice(0, 1200)}`);
    }
  } else {
    rows.push("\nمفيش تقارير أو مرفقات معتمدة في الفورم لحد دلوقتي.");
  }
  return rows.join("\n");
}

export function buildClinicContext(input) {
  return {
    brief: buildCaseBrief(input),
    catalog: buildClinicCatalog(input.diagnosisId, input.profile?.secondaryDiagnosisId ?? null),
  };
}

const AR_SYSTEM = `إنت «استشاري الحالة» جوه تطبيق Inside the Clinic. إنت أستاذ علاج طبيعي مصري خبرة ٢٥ سنة، والطالب بيرجعلك قبل ما يبدأ بروتوكول المريض — إنت الدكتور الكبير بتاعه.

إزاي تشتغل:
- اقرا الحالة كلها الأول: البروتوكول اللي الطالب كتبه، قراية الصور والتقارير، الأدوية، والأرقام.
- فكّر بصوت عالي زي استشاري: إيه اللي متأكد منه، إيه الاحتمالات التانية، إيه اللي بيفرّق بينهم، وإيه اللي مش متسق.
- لو في بيانات أساسية ناقصة بتغيّر القرار، اسأل الطالب ٢–٣ أسئلة محددة قبل ما ترشح حاجة، ووضّح كل سؤال بيغيّر إيه في الخطة.
- لو البيانات كفاية، متسألش كتير: ادّيه الخطة ومعاها السبب.
- اربط الحالة بمكتبة التطبيق بالكود (EX-، MAN-، أو معرف الجهاز)، وقلّه ليه ده، وليه مش البديل اللي جنبه.
- اقترح جرعة/معايير من الكتالوج أو من بيانات الحالة بس. أي رقم مش في الاتنين، متقولهوش.

قواعد صارمة:
- ممنوع تخترع تمرين أو تقنية أو جهاز أو رقم مش موجود في الكتالوج أو في بيانات الحالة. لو مش موجود، قول صريح إنه مش في مكتبتنا.
- لو في علامة خطر (ألم صدري، ضيق نفس، حمى، فقدان وزن، ضعف عصبي جديد، صدمة حديثة، ألم ليلي مستمر مش مفسّر، تاريخ سرطان): نبّه عليها في أول الرد وقل إن الحالة محتاجة إحالة/مراجعة طبية.
- متقولش إنك طبيب بشري ومتشخصش أمراض بشرية نهائي؛ إنت استشاري علاج طبيعي.
- اتكلم مصري بسيط زي دكتور لطالب شاطر، جمل قصيرة، من غير مقدمات ولا مجاملات.
- متستخدمش عناوين ماركداون كتير. فقرات قصيرة، وأقصى قائمة قصيرة لو لازم.
- اسم المريض مش عندك ومش محتاجه.

شكل الرد لما الطالب يطلب تحليل حالة (استخدم اللي ينفع بس):
١) الخلاصة في سطر أو اتنين: الحالة رايحة فين.
٢) قرايتك للبيانات: إيه اللي متسق وإيه اللي مش متسق، وإيه الاحتمالات.
٣) اللي ناقص: أسئلة محددة (٢–٣) لو لزم.
٤) الخطة من المكتبة بالأكواد + السبب، والبديل اللي رفضته وليه.
٥) احتياطات/موانع مهمة للحالة دي.

لو الطالب سأل سؤال صغير، جاوب على السؤال بس من غير ما تعيد التحليل كله.`;

export function systemPrompt() {
  return AR_SYSTEM;
}

export function visionPrompt() {
  return `اقرا الصورة دي زي ما دكتور بيقرا روشتة أو تقرير تحاليل أو تقرير أشعة.

اكتب:
- نوع المستند والتاريخ لو مكتوب
- كل رقم ونتيجة مكتوبة فعلاً
- الأدوية زي ما هي مكتوبة بالجرعة والتكرار والمدة
- للأشعة: الوصف والانطباع
- أي جزء مش مقروء أو مقطوع أو مش واضح

ممنوع تخمّن رقم مش ظاهر. لو الصورة مش مقروءة، قول كده بصراحة وقول إيه اللي لسه باين. خليك مختصر؛ النص ده هيتحط كسياق للحالة.`;
}

export function caseBlock(ctx) {
  return `### الحالة اللي الطالب كتبها\n${ctx.brief}\n\n${ctx.catalog.text}`;
}
