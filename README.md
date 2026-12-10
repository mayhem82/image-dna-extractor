# MAYHEM Image DNA Extraction

Source-preserving image extraction with a ten-pass review workflow, eight model-driven specialist roles and a full 26-section forensic report.

## Run

Node.js 22 or newer. No production dependencies.

```sh
npm test
npm start
```

Open `http://127.0.0.1:8787`. Original inspection, object records, multi-image comparison, corrections and exports work without a provider key. Automatic extraction requires `OPENAI_API_KEY` in the private server environment. The example configuration documents supported variables; the server does not load `.env` automatically. Use your process manager, hosting platform secrets or Node's `--env-file` option.

```sh
node --env-file=.env server.mjs
```

Never commit `.env`, credentials, originals or exported case files. A public deployment serves only the static app; GitHub Pages cannot run the private Node service. Deploy the private service on an HTTPS-capable Node host, set a strong `SERVICE_TOKEN` and restrict `ALLOWED_ORIGINS`, then connect it using the app's AI connection dialog. No hosting account or paid infrastructure has been provisioned.

## Extraction and evidence

Images remain in IndexedDB on the device until the user runs extraction or exports them. The app checks file signatures, retains original bytes and hashes, and records decoded dimensions. Animated GIF, PNG and WebP containers are rejected; frame extraction is not provided, so individual frames must be separately preserved before import. Container checks are not a full image decoder or a guarantee of image validity. Embedded EXIF is not parsed; capture time stays UNKNOWN. The browser's decoded orientation is the coordinate basis. A misleading extension never changes the preserved bytes.

Automatic extraction makes 17 model calls per image: a global census, eight named specialist requests contributing to fine detail, then the eight remaining passes. All roles use the configured model/provider; they are not independent people or vendors. Real results are required, with provider response IDs and usage retained. Incomplete output preserves partial findings and names remaining work; the next run resumes that stage. There is no simulated fallback. Model `gpt-4.1` is configurable through `OPENAI_MODEL`; access, compatibility and charges depend on the provider account.

AI records remain proposed. Human review proceeds through the ten passes in order; each object has its own review state. Later evidence revisions invalidate earlier final validation. The reviewed status does not assert that unknown or contradictory propositions became facts. A hash chain is local integrity checking, not notarisation or proof against a person who deliberately rebuilds the entire chain.

The 26 sections retain full text and source bindings. Ghost boxes identify partial, blocked, unclear or unknown regions. The fusion view supports manual comparisons and an explicitly requested model comparison of two preserved originals. Each proposed correspondence binds source hashes and rectangles, states evidence and perspective and chronology uncertainty, and can refer to existing source objects. Partial results and continuation requests are retained in the case history; they do not replace either independent source record. Review AI proposals against both originals. A live provider comparison has not been verified. Analyst and Legal views presently expose the same full forensic record. Public view includes only user-selected object excerpts; it is not an automatic privacy review.

MIRE is a separate interpretive request requiring the exact instruction `MIRE report` and a reviewed extraction. It uses forensic text only. It cannot change forensic source records. Each request retains its submitted forensic text and binds it to the reviewed history head; later changes mark the interpretation outdated. The private service checks the supplied text hash, history and review state, but does not independently authenticate the claimed reviewer or reconstruct the report from the case.

Exports: complete JSON including original bytes and all historical revisions; full report TXT with the complete event register; current object CSV; annotated PNG derivative; original-byte download; browser printing/save as PDF. No ZIP or QR output. The TXT includes history but does not contain the original image bytes; the complete JSON case does. Device storage can be cleared by the browser: export a complete case for an independent copy.

If two tabs make conflicting saves, the app attempts to keep the later tab's work as a separate recovery snapshot in IndexedDB. The recovery panel can download it or restore it as a new case. This requires available browser storage and has not yet been verified in a two-tab browser test.

## Build and deployment

```sh
npm run build
```

Only explicitly listed static assets go into `dist`. The Pages workflow tests and builds before deployment. Create the new public repository, push main, then choose GitHub Actions as its Pages source. No existing repository should be modified to substitute for the requested new repository. Source images supplied in the conversation are excluded from this codebase.

## Specification provenance and limits

Read `REQUIREMENTS.md` and `CODEX_HANDOVER.md` before extending the app. The complete original master specification was not recovered as a standalone authoritative document. Recovered prior excerpts and actual TRADESIGHT implementation files supplied the requirements used here. This build must not be represented as certified against the entire original specification.

A live paid AI extraction has not been tested: no provider key was available. Tests verify deterministic integrity, request/result validation and keyless API behavior; they do not measure vision accuracy, OCR reliability or forensic completeness.

