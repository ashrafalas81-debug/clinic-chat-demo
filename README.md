# استشاري الحالة — نسخة تجريبية

Demo of the clinical chat from Inside the Clinic (PR #45 on `physiomate-independent`), rebuilt as a static page so it can be tried in a browser without Vercel, Supabase or a login.

The student picks the diagnosis, writes the patient protocol, attaches an X-ray or a prescription photo, and the chat reads the image, works the case, asks what is missing, and then picks from the app's own libraries with the reason for the pick and the alternative it rejected.

## What is real here

- `data/miaShoulderExerciseLibrary.js` — the 62-exercise library the app renders, copied as-is.
- `data/miaShoulderManualTherapyLibrary.js` — the 25 manual techniques (MAN-01…MAN-25), copied as-is.
- `data/shoulderElectrotherapyLibrary.js` — the electrotherapy devices with parameters and contraindications, copied as-is.
- `data/recommendations.js` — the app's default exercise picks per diagnosis and phase, ported from `src/lib/hep/recommendations.ts`.
- `catalog.js` — port of `src/lib/clinic-chat/catalog.ts`: builds the catalogue from those files, filtered to the chosen diagnosis, and includes the app's default picks (exercises per phase, manual per stage, devices for the condition).
- `prompts.js` — port of `src/lib/clinic-chat/prompts.ts`: the consultant persona, hard rules, the case brief and the image-reading prompt.
- `engine.js` — browser port of `providers.ts` + `engine.server.ts`: one vision pass per attachment, then a streamed answer.

## What is different from the app

- The key is pasted into the page and kept in `localStorage`; calls go from the browser straight to Alibaba Model Studio. In the app the key stays on the server and calls go through `/api/clinic-chat/stream` with Supabase auth.
- Images only (no PDF text layer), and no writing of the reading back into the case file, because there is no case file here.
- No NVIDIA fallback, no per-user rate limit, no persistence.

## Models

| Role | Model |
| --- | --- |
| Reading images | `qwen3-vl-plus` |
| Clinical reasoning | `qwen3.8-max`, `enable_thinking: false` |

Endpoint: `https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions`.

## Run locally

Any static server works, module scripts need `http://`:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Key handling

The key never goes into this repo. Paste it once from the «المفتاح» button; it stays in that browser only. Clearing it removes it from `localStorage`.

This is a demo for judging the behaviour. The production feature stays in PR #45.
