# Requirements and inspected workflow provenance

## Authoritative user directions

Build Image DNA Extraction on a new GitHub repository. Automatic extraction with reviewable evidence records. Read specifications and inspect workflows used. Preserve full records without substituting compressed summaries. Keep observations, inferences and unknowns distinct. No ZIP or QR deliverables.

## Recovered requirements

Prior user-context excerpts identify `DNA-UNIV-v2.0-SPEC-20261121-0736-AEDT`, dated 21 November 2026, as a proposed full operational specification. Earlier excerpts identify Universal Forensic Protocol v2.0, 9 May 2025. These are recovered excerpts rather than the complete standalone master document. Historical 3×3/6×6 grids and the later 10×10 default remain distinct. This app implements 10×10 A–J/1–10 tracing; the original user requests still govern.

`spec.mjs` contains all recovered section names 00–25 and specialist scopes. `core.mjs` defines the ten passes, required object fields and flags. `app.mjs` binds objects to source pixels, grid cells and exact original hashes; `server.mjs` calls the provider and validates structured results. Ten passes alone do not prove completeness.

Source preservation: original bytes, actual-format sniffing, SHA-256, source-added event, decoded dimensions, explicit unparsed EXIF and unknown capture times. Animated GIF, PNG and WebP are rejected pending independently preserved frame support. Container checks do not replace full image decoding. Verified by signature and case-import integrity tests.

Evidence record: OBJECT_ID, IMAGE_ID, ZONE, COORDINATES, OBSERVED_DESCRIPTION, VISIBLE_PARTS, SURFACE_FEATURES, ORIENTATION, OCCLUSION, CLASSIFICATION, UNCERTAINTY, EVIDENCE_REFERENCE. Verified by object validation and source-reference tests. Bounding boxes are rectangles, not pixel-perfect segmentation masks.

Full report: all 26 sections, explicit absent entries, append-only additions and full pass text. Audit checks required entries for each source and human review. Cross-source sections cannot fill a different image's gaps. No speculative completion of unreadable text.

Specialists: Structor, Echoframe, Labelwatch, Shadowcall, Gridwarden, Chromasift, Spectrahold and Framehound. Each receives a real model request in the automatic pipeline. Role labels do not establish independence or evidential certainty.

Interactions and fusion: overlay relationship lines, linked object IDs, original images side by side, comparison descriptions and explicit UNKNOWN chronology. An optional automatic two-image comparison sends both source originals to the configured model, binds proposed correspondences to hashes and source-pixel rectangles, and retains partial outputs and continuation. It has not been checked with a live provider and requires human review.

Report views: full Analyst and Legal presentations; explicitly selected Public excerpts. Legal view is not separate legal analysis. MIRE requires explicit authorisation and reviewed extraction; interpretations remain separate.

Exports: original bytes, JSON, full TXT, object CSV, annotated PNG and browser PDF printing. The full TXT contains the complete event register including superseded revisions; complete JSON also contains original image bytes. No ZIP/QR.

## Repository workflows inspected

- https://github.com/mayhem82/TRADESIGHT/blob/main/build-plan-v2/12-image-dna-engine.md — image-linked records and separation of observations/conclusions.
- https://github.com/mayhem82/TRADESIGHT/blob/main/src/image/analyze-image-record.js — analyzes supplied observations; it does not extract from pixels.
- TRADESIGHT `image-record.js`, `visual-observation.js`, `image-confidence.js` and `src/modules/image.js` — input record structures inspected. Description-length confidence scoring was not adopted as factual certainty.
- https://github.com/mayhem82/TRADESIGHT/blob/main/src/agents/run-agent-pipeline.js — deterministic note orchestration, alongside registry and selection modules; not independent vision model calls.
- TRADESIGHT runtime, report audience profiles, report section builder and exporter — source binding and audience views inspected.
- TRADESIGHT attachment metadata — metadata-only records, not original-byte preservation.
- TRADESIGHT `buildos/state.json` and quality gates — real code/testing before completion claims.
- TRADESIGHT `.github/workflows/deploy.yml` and mayhem-investigations validation/Pages workflows — verify before deployment, with deploy permissions scoped to the deploy job.
- `TRADESIGHT_Specification_2_Module_Compliance_Framework.pdf` — read in full; construction-module rules are not silently applied as universal legal findings.

## Provider implementation references

- https://developers.openai.com/api/docs/guides/images-vision
- https://developers.openai.com/api/docs/guides/structured-outputs

No model key, paid extraction, deployment or original-master-spec certification is claimed. See handover for current verification and remaining work.
