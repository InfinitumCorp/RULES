> Copy of `outputs/oss-intel/REUSE-REPORT.md` from the Infinitum site build workspace. The inventories (`INVENTORY.md`, `INVENTORY-BIGTECH.md`, JSON) and the shallow clones are kept locally in that `oss-intel` folder.

# Outside public code: reuse report for Infinitum Corporation

Surveyed 2026-11-06. Licenses were checked from each clone's actual `LICENSE` / `NOTICE` files (`license-scan.json`), not just GitHub's label. Metadata for every public repo is in `INVENTORY.md` / `inventory-all-repos.json`. Clones live in `oss-intel/<org>/<repo>`; they are shallow (`--depth 1`), were cloned with hooks disabled and LFS smudge off, and **nothing in them has been installed, built or run**.

Products follow `brand/wordmarks.md` in InfinitumCorp/RULES. `:\ARCHITECT\` is the new name for the former `/CNDCTR/`.

## Ground rules (apply to every row)

1. **Permissive (MIT, Apache-2.0, BSD, ISC, CC0):** reuse is allowed. Prefer adding the package as a dependency over copying source. If you copy or vendor code:
   - **MIT / BSD / ISC:** keep the copyright line and the license text, e.g. in `THIRD_PARTY_NOTICES.md` and in any shipped "Open-source licenses" screen.
   - **Apache-2.0:** also keep the upstream `NOTICE` file contents, mark changed files ("Modified by Infinitum Corporation, 2026"), and remember the patent grant ends if you sue over patents in that code.
   - **BSD-3:** never use the upstream company's name to endorse an Infinitum product.
2. **Copyleft (GPL / AGPL / LGPL / MPL):** reference only. Don't copy code from these repos into Infinitum products. (MPL and LGPL could be used as unmodified libraries, but that needs a separate review.)
3. **No license file, or a proprietary/custom license:** all rights reserved. Read for ideas only; never copy.
4. **Never take** trademarks, product names, logos, branding, model names used as branding (e.g. "Grok", "Codex", "Lattice", "Blueprint"), or anything non-public. Name upstream projects only in attribution.
5. **Model weights and datasets** carry their own terms. Check the model card or dataset license before shipping, separately from the code license.
6. **Treat the clones as untrusted:** read any `setup.py`, `prepare` or `postinstall` script before running it. The scan flagged these in tiktoken, CLIP, human-eval, liblithium, submanager (`setup.py`) and openai-node, openai-agents-js, blueprint, palantir-mcp, xai-sdk-ts (`prepare`).
7. **Export control:** use from defense-adjacent orgs (Anduril, Palantir defense examples) inside ODIN° and the MIL editions still has to clear ITAR/EAR review on Infinitum's side.

Status legend: ✅ reuse (permissive), ⚠️ reuse with conditions, 🚫 do not copy (reference only).

## Mach Industries

github.com/machindustries is a verified org (domain machindustries.com) with **no public repositories**. Nothing to reuse.

## OpenAI (github.com/openai): 278 public repos, 49 cloned

| Repo | License (file) | What Infinitum can use | Product | Obligations / restrictions | Status |
|---|---|---|---|---|---|
| codex | Apache-2.0 + NOTICE + `third_party/` | Agent-harness patterns in `codex-rs/`: `linux-sandbox` (Landlock/seccomp), `windows-sandbox-rs`, `execpolicy` (command allow/deny rules), `apply-patch`, `rmcp-client` (MCP client), `network-proxy`, `secrets`, `process-hardening`, `exec-server` | :\ARCHITECT\, SCALVS.ai | Keep NOTICE; `third_party/` has its own licenses; don't use the "Codex" name | ✅ |
| codex-security | Apache-2.0 | Vulnerability find → validate → fix loop, TS SDK | :\ARCHITECT\, VEIL</> | Keep license; no OpenAI branding | ✅ |
| codex-plugin-cc | Apache-2.0 + NOTICE | Pattern for delegating review/rescue tasks between agents | :\ARCHITECT\ | Keep NOTICE | ✅ |
| symphony | Apache-2.0 + NOTICE | Isolated autonomous implementation runs per task (Elixir) | :\ARCHITECT\, SCALVS.ai | Keep NOTICE | ✅ |
| openai-agents-python | MIT | Multi-agent framework (handoffs, guardrails, tracing); `pip install openai-agents` | SCALVS.ai, +SPCTR | MIT notice | ✅ |
| openai-agents-js | MIT | Same in TS, plus voice agents; npm `@openai/agents` | SCALVS.ai, METATRON¹⁰⁰ | MIT notice; `prepare` script, read before install from source | ✅ |
| swarm | MIT | Minimal handoff/routine orchestration pattern (educational) | SCALVS.ai | MIT notice | ✅ |
| openai-python / openai-node | Apache-2.0 | Official API clients (OpenAI-compatible endpoints) | :\ARCHITECT\, SCALVS.ai, Cumulus://Cloud | Dependency only | ✅ |
| openai-openapi | MIT | OpenAPI spec of the API: generate an OpenAI-compatible gateway on Cumulus | Cumulus://Cloud | MIT notice | ✅ |
| gpt-oss | Apache-2.0 | Open-weight 20B/120B models plus reference inference: self-hosted LLM | Cumulus://Cloud, #THRONE, ODIN° (air-gapped) | Apache-2.0 weights; also follow the gpt-oss usage policy in the repo | ⚠️ |
| harmony | Apache-2.0 | Response-format renderer that gpt-oss needs (Rust/Python) | Cumulus://Cloud, #THRONE | Keep license | ✅ |
| whisper | MIT | Speech-to-text (code + weights MIT); `pip install openai-whisper` | E(O)N, [HRVST], METATRON¹⁰⁰, ODIN° | MIT notice; needs ffmpeg | ✅ |
| tiktoken | MIT | Fast BPE token counting for context-window management | SCALVS.ai, :\ARCHITECT\, Cumulus://Cloud | MIT; `setup.py` builds Rust | ✅ |
| CLIP | MIT | Image–text embeddings: zero-shot tagging and visual search | [HRVST], >_ARGUS, ei·det·ic | MIT; weights' model card warns against surveillance-style face ID, so don't use it for identity matching | ⚠️ |
| privacy-filter | Apache-2.0 | On-device PII detection and masking model plus `opf` CLI (1.5B / 50M active) | ei·det·ic, FABRIC, VEIL</>, [HRVST], +SPCTR | Keep license; check checkpoint terms | ✅ |
| openai-realtime-embedded | MIT | Realtime voice on microcontrollers (ESP32) | E(O)N | MIT notice | ✅ |
| realtime-voice-component | Apache-2.0 | Drop-in realtime voice UI component | METATRON¹⁰⁰, E(O)N | Keep license | ✅ |
| openai-realtime-agents | MIT | Agent handoff patterns over the Realtime API | METATRON¹⁰⁰, +SPCTR | MIT | ✅ |
| openai-voice-agent-sdk-sample | MIT | Voice layer for the Agents SDK | E(O)N, METATRON¹⁰⁰ | MIT | ✅ |
| openai-live-console | MIT + THIRD_PARTY_NOTICES | Local voice console with read-only tools and backend delegation | E(O)N, ODIN° | Keep both notice files | ✅ |
| openai-cua-sample-app | MIT | Computer-use agent harness (browser/VM) | SCALVS.ai, :\ARCHITECT\ | MIT | ✅ |
| mcp-extensions | Apache-2.0 | Build MCP plugins that act like native app features | METATRON¹⁰⁰, :\ARCHITECT\ | Keep license | ✅ |
| apps-sdk-ui | MIT | UI kit for apps inside chat clients | METATRON¹⁰⁰ | MIT; don't copy OpenAI visual identity | ✅ |
| chatkit-js | Apache-2.0 + NOTICE | Embeddable chat UI | +SPCTR, METATRON¹⁰⁰, site | Keep NOTICE | ✅ |
| tunnel-client | Apache-2.0 + NOTICE | Customer-run outbound tunnel so private/localhost MCP servers reach a cloud agent | FABRIC, Cumulus://Cloud, ÆTHER | Keep NOTICE | ✅ |
| sample-deep-research-mcp | MIT | Minimal search/fetch MCP server shape | SCALVS.ai, >_ARGUS | MIT | ✅ |
| openai-knowledge-retrieval | MIT | RAG starter (ingest → index → cite) | SCALVS.ai, +SPCTR | MIT | ✅ |
| openai-cs-agents-demo | MIT | Customer-service multi-agent demo with guardrails | +SPCTR | MIT | ✅ |
| openai-security-bots | MIT | Slack-based security triage bots | VEIL</>, ODIN° SOC | MIT | ✅ |
| evals | MIT (code); per-dataset licenses | Eval harness and registry | :\ARCHITECT\, SCALVS.ai QA | **Datasets under `evals/registry/data` differ**: some CC-BY-SA/GFDL (copyleft), so don't ship those | ⚠️ |
| simple-evals / human-eval | MIT | Lightweight benchmark runners (code generation: HumanEval) | :\ARCHITECT\ | MIT; human-eval runs model-written code, so sandbox it | ✅ |
| model_spec | CC0-1.0 | Public-domain behaviour spec: a starting point for Infinitum's AI conduct policy | SCALVS.ai, all AI products | None (CC0); still don't present it as OpenAI's | ✅ |
| skills, plugins, role-specific-plugins, codex-universal, openai-mcpkit | **No license** | Read for ideas | — | All rights reserved | 🚫 |
| tart, orchard, openai-responses-starter-app, openai-testing-agent-demo, mle-bench, openai-chatkit-advanced-samples | NOASSERTION (custom/unclear) | Not cloned; tart uses Fair Source (not open source) | — | Read the license before any use | 🚫 |

Not cloned but permissive and possibly worth a look later: `openai-cookbook` (MIT, ~1 GB), `baselines` and `spinningup` (MIT, reinforcement learning for DAEMON/POLLEN control research), `shap-e` / `point-e` (MIT, 3D generation), `openai-go`, `openai-java`, `openai-dotnet`.

## xAI / Grok (github.com/xai-org): 12 public repos, 9 cloned

| Repo | License (file) | What Infinitum can use | Product | Obligations / restrictions | Status |
|---|---|---|---|---|---|
| grok-1 | Apache-2.0 (code + weights) | 314B MoE open weights plus JAX inference: research or on-prem LLM | Cumulus://Cloud, #THRONE | Keep license; weights are huge (download separately via torrent/HF); "Grok" name not usable | ✅ |
| x-algorithm | Apache-2.0 | Large-scale recommendation stack: `candidate-pipeline`, `home-mixer`, `simclusters`, `visibility-filtering`, `user-cred-v2`, `abuse-*`, `safety-label-*` | FABRIC (data-economy feed/ranking), [HRVST], +SPCTR, ei·det·ic (trust scoring) | Keep license; much of it is Twitter-derived (Scala); review per-file headers | ✅ |
| xai-sdk-python / xai-sdk-ts | Apache-2.0 (+ NOTICE for TS) | gRPC SDKs, so Infinitum products can add Grok as a model provider | :\ARCHITECT\, SCALVS.ai | Keep NOTICE; TS has a `prepare` script | ✅ |
| xai-proto | Apache-2.0 | Protobuf API definitions: a template for Infinitum's own gRPC model API | Cumulus://Cloud | Keep license | ✅ |
| grok-build-plugin-cc | Apache-2.0 + NOTICE | Cross-agent delegation plugin pattern | :\ARCHITECT\ | Keep NOTICE | ✅ |
| grok-build | Apache-2.0 + THIRD-PARTY-NOTICES (verified) | Coding-agent harness and full-screen TUI (Rust) | :\ARCHITECT\ | Keep LICENSE and THIRD-PARTY-NOTICES; no Grok/xAI branding | ✅ |
| community-writer | Apache-2.0 | AI drafting of Community-Notes-style context notes | FABRIC (trust layer), Firmament Network | Keep license | ✅ |
| xai-cookbook | MIT (root LICENSE) | API usage examples | SCALVS.ai | MIT; GitHub labels it NOASSERTION, so check individual notebooks for other notices | ✅ |
| grok-prompts | **AGPL-3.0** | System-prompt design as reference only | — | Copyleft: don't copy | 🚫 |
| plugin-marketplace | **No license** | — | — | All rights reserved | 🚫 |

## Palantir (github.com/palantir): 268 public repos, 27 cloned

| Repo | License (file) | What Infinitum can use | Product | Obligations / restrictions | Status |
|---|---|---|---|---|---|
| blueprint | Apache-2.0 | React UI toolkit for dense data apps: npm `@blueprintjs/core`, `/table`, `/datetime`, `/select` | ODIN°, METATRON¹⁰⁰, >_ARGUS, +SPCTR dashboards | Dependency; theme it in Infinitum styling, don't copy Palantir's look; `prepare` script | ✅ |
| plottable | MIT | D3 chart components | >_ARGUS, METATRON¹⁰⁰ | MIT notice | ✅ |
| conjure / conjure-typescript | Apache-2.0 | Strongly typed HTTP/JSON API IDL with client/server code generation | FABRIC, Cumulus://Cloud, ODIN° internal APIs | Keep license | ✅ |
| resource-identifier | Apache-2.0 | RID spec (`ri.service.instance.type.locator`) for cross-app object IDs | Cumulus://Cloud, FABRIC, ODIN° | Keep license | ✅ |
| metric-schema | Apache-2.0 | Declarative metric definitions with code generation | Cumulus://Cloud, all services | Keep license | ✅ |
| hadoop-crypto | Apache-2.0 | Per-file client-side encryption design (key wrapping) | Cumulus://Cloud storage, FABRIC | Keep license | ✅ |
| serde-encrypted-value / go-encrypted-config-value | Apache-2.0 / BSD-3 | Encrypted config values (Rust/Go) | ÆTHER, Cumulus://Cloud, DAEMON ground station | Keep notices; BSD: no endorsement | ✅ |
| safe-logging | Apache-2.0 | Safe/unsafe log-argument tagging to keep PII out of logs | ei·det·ic, FABRIC, +SPCTR | Keep license | ✅ |
| witchcraft-rust-server | Apache-2.0 | Opinionated Rust service server (health, metrics, config) | Cumulus://Cloud, ÆTHER backend | Keep license | ✅ |
| windows-event-forwarding / osquery-configuration / alerting-detection-strategy-framework / exploitguard | MIT | Endpoint detection configs, osquery packs, alerting-strategy template, Windows Exploit Guard hardening | ODIN° SOC, #THRONE fleet hardening, VEIL</> | MIT notices | ✅ |
| phishcatch | Apache-2.0 | Browser extension that detects corporate-password reuse on outside sites | VEIL</> Browser | Keep license | ✅ |
| log4j-sniffer | Apache-2.0 | Archive scanner for vulnerable dependencies | :\ARCHITECT\ (supply-chain checks) | Keep license | ✅ |
| policy-bot / go-githubapp / bulldozer | Apache-2.0 | PR approval-policy GitHub App, app framework, auto-merge bot | Internal (InfinitumCorp GitHub), :\ARCHITECT\ | Keep license; bulldozer clone still retrying | ✅ |
| foundry-platform-python / gotham-platform-python | Apache-2.0 | Official Foundry/Gotham API clients, for interop when a customer runs Palantir | ODIN°, >_ARGUS | Code is Apache, but using the APIs needs a Palantir account and its terms | ⚠️ |
| defense-sdk-examples | Apache-2.0 (root) | Ontology-explorer and Gotham API explorer examples | ODIN°, >_ARGUS | Needs Palantir's Defense SDK, which is under separate terms; export review | ⚠️ |
| palantir-mcp | MIT | MCP server that bridges agents to a data platform | SCALVS.ai, ODIN° | MIT notice; `prepare` script | ✅ |
| osdk-ts, ontology-starter-react-app, foundry-platform-typescript, fedstart-helm-charts | **No license** | Ontology SDK patterns (an earlier skill copy is in `skill-downloads/palantir-osdk-ts`) | — | All rights reserved | 🚫 |
| trove | LGPL-2.1 | — | — | Copyleft | 🚫 |

## SpaceX (github.com/spacex): 26 public repos, 0 cloned · r/SpaceX community (github.com/r-spacex): 14 repos, 2 cloned

The official `spacex` account holds only old kernel trees and forks of third-party tools (FreeNAS, paperless-ngx, Terraform providers, Puppet modules); there is no SpaceX-authored product code. None of it is worth cloning. The kernels and community.general are GPL, so 🚫. For the forks, use the original upstream projects instead.

| Repo | License (file) | What Infinitum can use | Product | Obligations / restrictions | Status |
|---|---|---|---|---|---|
| r-spacex/SpaceX-API | Apache-2.0 (archived) | Open REST API and dataset of launches, rockets, cores, Starlink satellites and launchpads (Node/Mongo); Starlink orbital data | ÆTHER (satellite-link planning), site content/demos | Keep license; community project, not SpaceX; data may be stale since 2024; no SpaceX marks | ✅ |
| r-spacex/submanager | MIT | Reddit bot framework (threads, wiki, widgets) | Site/community ops | MIT | ✅ |
| spacexstats-react, launch-timeline, starship-timeline, maxq-* (design system), api-style-guide | **No license** | Ideas only | — | All rights reserved | 🚫 |

## Tesla (github.com/teslamotors): 67 public repos, 8 cloned

| Repo | License (file) | What Infinitum can use | Product | Obligations / restrictions | Status |
|---|---|---|---|---|---|
| fleet-telemetry | Apache-2.0 | mTLS vehicle-to-server telemetry ingestion in Go: `protos/vehicle_data.proto`, alert/error/connectivity schemas, pluggable sinks in `datastore/` (Kafka, Kinesis, Pub/Sub, MQTT, ZMQ, Redis) | DAEMON, SLUG, ORBIS, POLLEN fleet telemetry; Flower base station; ODIN° | Keep license; write your own field names rather than copying Tesla's vehicle-specific schema | ✅ |
| vehicle-command | Apache-2.0 | End-to-end authenticated command protocol: `pkg/protocol`, `pkg/sign`, `pkg/connector` (BLE + internet), key pairing, replay protection | DAEMON, SLUG, POLLEN (signed operator commands), E(O)N pairing | Keep license | ✅ |
| liblithium | Apache-2.0 + NOTICE | Tiny portable crypto library (Gimli hash, X25519 signatures) for MCUs | POLLEN, ORBIS, Flower firmware; E(O)N | Keep NOTICE; needs your own crypto review before flight use | ✅ |
| fixed-containers | MIT | Header-only C++ containers with no dynamic allocation (constexpr) | DAEMON / POLLEN / SLUG flight firmware | MIT notice | ✅ |
| react-native-camera-kit | MIT | High-performance camera library for React Native (`npm i react-native-camera-kit`) | [HRVST] companion app, E(O)N app | MIT | ✅ |
| kafka-helmsman | MIT | Kafka topic/quota automation | Cumulus://Cloud, FABRIC | MIT | ✅ |
| ansible_puller | MIT | Pull-based Ansible daemon for large fleets | #THRONE fleet, Flower stations | MIT | ✅ |
| express-pprof-middleware | MIT | Profiling endpoints for Express | site / Node services | MIT; never expose it in production | ✅ |
| light-show, custom-wraps, roadster, ttpoe (Tesla Transport Protocol over Ethernet), dashcam, LVCS, helm-charts | **No license** | ttpoe is a useful low-latency L2 transport design to *read* for ÆTHER | — | All rights reserved | 🚫 |
| linux, buildroot, coreboot, qt and GPL forks | GPL / NOASSERTION | — | — | Copyleft | 🚫 |

## Anduril (github.com/anduril): 18 public repos, 17 cloned

| Repo | License (file) | What Infinitum can use | Product | Obligations / restrictions | Status |
|---|---|---|---|---|---|
| jetpack-nixos | MIT | Reproducible NixOS images for NVIDIA Jetson (flashing, OTA, CUDA) | DAEMON / SLUG edge compute, >_ARGUS edge nodes, #THRONE edge SKU | MIT notice | ✅ |
| nixel | MIT (verified) | Nix tooling | Build infrastructure | MIT notice | ✅ |
| mcap-rs | Apache-2.0 (archived) | MCAP robotics log read/write in Rust | >_ARGUS, DAEMON flight logs | Archived: use upstream `mcap` (Foxglove, MIT) instead | ✅ |
| lattice-sdk-{python,javascript,go,rust,java,cpp}, lattice-sdk-ai, sample-app-* (7) | **Anduril Lattice SDK License Agreement (proprietary)** | Interop only: build an ODIN° / >_ARGUS connector that talks to a customer's Lattice | ODIN°, >_ARGUS (interop only) | §3.1 use only to build apps for Lattice; §3.2/3.4 no copying, modifying, derivative works or competing SDK; §3.7 no trademarks; §14.5 US export controls; revocable. **Never copy Lattice code or schemas into Infinitum products** | 🚫 (copy) / ⚠️ (interop) |
| golangci-lint | GPL-3.0 fork (archived) | — | — | Copyleft | 🚫 |

## Top picks by product

| Product | Best reuse (permissive) |
|---|---|
| :\ARCHITECT\ | codex `codex-rs` sandbox, execpolicy and apply-patch crates (Apache); symphony; grok-build (once verified); evals/human-eval; log4j-sniffer; policy-bot |
| SCALVS.ai | openai-agents-python / -js (MIT); tiktoken; openai-knowledge-retrieval; palantir-mcp; model_spec (CC0) as a policy base |
| METATRON¹⁰⁰ | blueprint (Apache); realtime-voice-component; mcp-extensions; apps-sdk-ui; chatkit-js |
| ODIN° | blueprint UI; fleet-telemetry ingestion; vehicle-command signing; gpt-oss + whisper air-gapped; Palantir SOC configs; Lattice/Gotham interop via official SDKs only |
| >_ARGUS | CLIP tagging (no face ID); jetpack-nixos edge; mcap logs; plottable |
| DAEMON / SLUG / ORBIS / POLLEN / Flower | fleet-telemetry, vehicle-command, liblithium, fixed-containers, jetpack-nixos |
| ÆTHER | tunnel-client pattern; serde/go encrypted config; SpaceX-API Starlink orbital data; (ttpoe reference only) |
| FABRIC | conjure, resource-identifier, x-algorithm ranking/trust, community-writer, privacy-filter, safe-logging |
| VEIL</> | phishcatch; privacy-filter; codex-security; openai-security-bots |
| E(O)N | whisper; openai-realtime-embedded; liblithium; vehicle-command pairing; react-native-camera-kit |
| [HRVST] / ei·det·ic | privacy-filter (PII masking before data-exchange listings); CLIP (no identity matching); safe-logging |
| +SPCTR | openai-cs-agents-demo; chatkit-js; openai-agents |
| Cumulus://Cloud / #THRONE | gpt-oss + harmony; grok-1 weights; openai-openapi compatible gateway; hadoop-crypto; kafka-helmsman; witchcraft-rust-server; ansible_puller |

---

# Part 2: Big-tech orgs

Method: GitHub search API, top 200 non-fork repos by stars per org (full lists in `INVENTORY-BIGTECH.md`), then 67 shallow clones with licenses read from the cloned files. presidio, co-tracker and aip-community-registry didn't clone, so their LICENSE files were read directly from raw.githubusercontent.com.

Stack rule for anything built from this list: every product domain is hosted on **Cloudflare** (Pages/Workers) and the backend is **Supabase**. No pricing anywhere in Infinitum products.

| Org / repo | License (file) | What Infinitum can use | Product | Obligations / restrictions | Status |
|---|---|---|---|---|---|
| google/langextract | Apache-2.0 | LLM-driven structured extraction from unstructured text, with source grounding | >_ARGUS, +SPCTR, ei·det·ic | Keep license | ✅ |
| google/magika | Apache-2.0 | AI file-type detection (Python/JS/Rust), to scan uploads before they're stored | Cumulus://Cloud, FABRIC, VEIL</> | Keep license | ✅ |
| google/osv-scanner | Apache-2.0 | Dependency vulnerability scanning in CI | :\ARCHITECT\, all repos | Keep license | ✅ |
| google/tsunami-security-scanner | Apache-2.0 | Plugin-based network vulnerability scanner | ODIN° SOC, Cumulus://Cloud | Keep license | ✅ |
| google/differential-privacy | Apache-2.0 (+ `third_party/`) | DP aggregation libraries (C++/Go/Java) | [HRVST], FABRIC data exchange, ei·det·ic | Keep license and third_party notices | ✅ |
| google/s2geometry | Apache-2.0 + NOTICE | Spherical geometry and cell indexing | >_ARGUS, ODIN°, DAEMON geofencing | Keep NOTICE | ✅ |
| google/adk-python | Apache-2.0 | Code-first agent toolkit with evals | SCALVS.ai | Keep license | ✅ |
| google-deepmind/mujoco | Apache-2.0 | Physics simulator for control and RL | DAEMON, ORBIS, POLLEN, SLUG simulation | Keep license | ✅ |
| google-deepmind/gemma | Apache-2.0 (library) | Gemma JAX library | Cumulus://Cloud | **Gemma weights use the separate Gemma Terms of Use** (use restrictions), so review them before shipping weights | ⚠️ |
| google-deepmind/tapnet | Apache-2.0 | Track-any-point video tracking | >_ARGUS, DAEMON visual odometry | Check each checkpoint's license | ✅ |
| facebookresearch/segment-anything, sam2 | Apache-2.0 (sam2 also BSD-3 cctorch) | Promptable image/video segmentation | >_ARGUS, [HRVST], ORBIS | Keep license; SAM 3 and DINOv3 are NOASSERTION (custom), so don't use them without review | ✅ |
| facebookresearch/dinov2 | Apache-2.0 (core); Cell-DINO/XRay-DINO extras CC-BY / custom | Self-supervised visual features | >_ARGUS, [HRVST] | Use only the core Apache code and weights | ⚠️ |
| facebookresearch/map-anything | Apache-2.0 | Feed-forward metric 3D reconstruction | DAEMON / SLUG mapping, >_ARGUS | Keep license | ✅ |
| facebookresearch/encodec | MIT | Neural audio codec at very low bitrates (1.5–24 kbps) | E(O)N, ÆTHER voice over narrow links | MIT notice | ✅ |
| facebookresearch/co-tracker, vggt, seamless_communication, sapiens | **CC-BY-NC 4.0 / custom** | — | — | Non-commercial: do not use | 🚫 |
| meta-llama/llama-models, PurpleLlama, llama | **Llama Community License (custom)** | Llama Guard / CyberSecEval ideas | — | Custom license with an acceptable-use policy and naming requirements; needs legal review before any use | 🚫 / ⚠️ |
| microsoft/presidio | MIT | PII detection and anonymization (analyzer + anonymizer) | ei·det·ic, FABRIC, +SPCTR, [HRVST] | MIT notice | ✅ |
| microsoft/BitNet | MIT | 1-bit LLM inference (bitnet.cpp) for CPU/edge | E(O)N, POLLEN, Flower, #THRONE | MIT | ✅ |
| microsoft/graphrag | MIT | Graph-based RAG over document corpora | >_ARGUS, +SPCTR, SCALVS.ai | MIT | ✅ |
| microsoft/markitdown | MIT | Convert Office/PDF/etc. to Markdown for LLM ingestion | SCALVS.ai, :\ARCHITECT\ | MIT | ✅ |
| microsoft/playwright-mcp | Apache-2.0 | Browser-automation MCP server | :\ARCHITECT\, SCALVS.ai | Keep license | ✅ |
| microsoft/TypeChat | MIT | Schema-typed natural-language → JSON | METATRON¹⁰⁰ | MIT | ✅ |
| microsoft/VibeVoice | MIT (code) | Long-form and realtime TTS | E(O)N, METATRON¹⁰⁰ | Microsoft pulled parts of it over deepfake misuse and the README calls it a research framework; voice cloning is off-limits; disclose synthetic speech | ⚠️ |
| microsoft/autogen, OmniParser | **CC-BY-4.0** (docs-style license on code) | — | — | Attribution license, not a software license; reference only | 🚫 |
| microsoft/AirSim | NOASSERTION (archived) | Drone simulator (Unreal) | — | Not cloned; archived; use mujoco instead | 🚫 |
| apple/swift-crypto | Apache-2.0 + NOTICE | CryptoKit API on all platforms | E(O)N, [HRVST] iOS apps, ÆTHER | Keep NOTICE | ✅ |
| apple/swift-homomorphic-encryption | Apache-2.0 + NOTICE | Private information retrieval and homomorphic encryption | FABRIC (private lookups), ei·det·ic | Keep NOTICE | ✅ |
| apple/password-manager-resources | MIT | Password rules and shared-credential quirks data | VEIL</> Browser | MIT | ✅ |
| apple/embedding-atlas | MIT | Interactive embedding visualization | >_ARGUS, SCALVS.ai | MIT | ✅ |
| apple/pfl-research | Apache-2.0 | Private federated-learning simulation | [HRVST], E(O)N on-device learning | Keep license | ✅ |
| aws/s2n-quic | Apache-2.0 + NOTICE | Rust QUIC implementation | ÆTHER, VEIL VPN | Keep NOTICE | ✅ |
| awslabs/git-secrets | Apache-2.0 + NOTICE | Pre-commit secret scanning | All repos | Keep NOTICE | ✅ |
| awslabs/cli-agent-orchestrator | Apache-2.0 + NOTICE | Orchestrating several coding-agent CLIs | :\ARCHITECT\ | Keep NOTICE | ✅ |
| NVIDIA/garak | Apache-2.0 | LLM vulnerability scanner (prompt injection, jailbreaks) | SCALVS.ai, :\ARCHITECT\, ODIN° | Keep license | ✅ |
| NVIDIA/OpenShell | Apache-2.0 + THIRD-PARTY-NOTICES | Safe private runtime for autonomous agents | :\ARCHITECT\, SCALVS.ai | Keep notices | ✅ |
| NVIDIA/SkillSpector | Apache-2.0 + THIRD_PARTY_NOTICES | Security scanner for agent skills | :\ARCHITECT\ | Keep notices | ✅ |
| NVIDIA/TensorRT-LLM, Megatron-LM, cosmos, cutlass | NOASSERTION | — | — | Read the license before any use | 🚫 |
| Netflix/bless | Apache-2.0 + NOTICE | Short-lived SSH certificate authority | #THRONE fleet, Cumulus://Cloud ops | Keep NOTICE; AWS Lambda-specific, so port it to a Cloudflare Worker | ✅ |
| Netflix/msl | Apache-2.0 | Message Security Layer: entity auth, key exchange, encrypted and integrity-protected messages | ÆTHER, FABRIC, E(O)N | Keep license | ✅ |
| uber/h3, h3-js | Apache-2.0 + NOTICE | Hexagonal hierarchical geospatial index | >_ARGUS, ODIN°, POLLEN swarm sectoring, DAEMON | Keep NOTICE | ✅ |
| uber/ADR | Apache-2.0 + NOTICE | AI-agent observability and security benchmarks | SCALVS.ai, :\ARCHITECT\ | Keep NOTICE | ✅ |
| cloudflare/boringtun | BSD-3-Clause | Userspace WireGuard in Rust | VEIL VPN, ÆTHER | BSD-3 notice; no Cloudflare endorsement; "WireGuard" is a registered trademark, so don't brand the product with it | ✅ |
| cloudflare/quiche | BSD-2-Clause | QUIC + HTTP/3 | ÆTHER, VEIL</> | BSD-2 notice | ✅ |
| cloudflare/pingora | Apache-2.0 | Rust framework for fast programmable proxies | Cumulus://Cloud gateway, VEIL VPN | Keep license | ✅ |
| cloudflare/cfssl | BSD-2-Clause | PKI/TLS toolkit: run an internal CA for device certificates | DAEMON / POLLEN / Flower mTLS, ÆTHER | BSD-2 notice | ✅ |
| cloudflare/circl | BSD-3-Clause | Post-quantum and advanced crypto (ML-KEM, ML-DSA, HPKE) in Go | ÆTHER, FABRIC, Firmament Network, VEIL | BSD-3 notice | ✅ |
| cloudflare/gokey | BSD-3-Clause | Vaultless deterministic password derivation | VEIL</> | BSD-3 notice | ✅ |
| cloudflare/workers-oauth-provider | MIT | OAuth 2.1 provider on Workers, to secure remote MCP servers | SCALVS.ai, METATRON¹⁰⁰ | MIT | ✅ |
| cloudflare/security-audit-skill | MIT | Multi-phase security-audit agent skill | :\ARCHITECT\ | MIT | ✅ |
| anthropics/sandbox-runtime | Apache-2.0 | Filesystem and network sandboxing for agent processes | :\ARCHITECT\ | Keep license; `prepare` script | ✅ |
| anthropics/claude-agent-sdk-python | MIT | Agent SDK (Claude as provider) | SCALVS.ai, :\ARCHITECT\ | MIT | ✅ |
| anthropics/claude-code-security-review | MIT | AI security-review GitHub Action | All InfinitumCorp repos | MIT | ✅ |
| anthropics/claude-quickstarts | MIT | Agent / computer-use / support starters | SCALVS.ai, +SPCTR | MIT | ✅ |
| anthropics/skills, claude-code, courses | **No license / custom** | — | — | All rights reserved | 🚫 |
| huggingface/smolagents | Apache-2.0 | Code-acting agents | SCALVS.ai | Keep license | ✅ |
| huggingface/speech-to-speech | Apache-2.0 | Open-model voice-agent pipeline (VAD → STT → LLM → TTS) | E(O)N, METATRON¹⁰⁰ | Check each model's license | ✅ |
| huggingface/parler-tts | Apache-2.0 | Controllable TTS | E(O)N | Check checkpoint licenses | ✅ |
| huggingface/text-embeddings-inference | Apache-2.0 | Fast embedding server | Cumulus://Cloud, SCALVS.ai | Keep license | ✅ |
| huggingface/nanoVLM | Apache-2.0 | Small trainable vision-language model | [HRVST], ORBIS | Keep license | ✅ |
| stripe/smokescreen | MIT | Egress HTTP proxy that blocks SSRF and internal addresses | Cumulus://Cloud, SCALVS.ai tool calls | MIT | ✅ |
| stripe/ai | MIT | Agent toolkit for payments | — | Not needed (no pricing in products) | — |
| shopify/toxiproxy | MIT | TCP proxy that injects latency, loss and partitions | ÆTHER mesh testing, DAEMON link testing | MIT | ✅ |
| shopify/ejson | MIT | Asymmetric-encrypted secrets in the repo | All services | MIT | ✅ |
| shopify/restyle | MIT | Typed React Native UI system | E(O)N, [HRVST] mobile apps | MIT | ✅ |
| vercel/chat | MIT | Universal chat layer for bots and agents (Slack/Teams/Discord adapters) | SCALVS.ai, +SPCTR | MIT; runs on Workers | ✅ |
| vercel/resumable-stream | MIT (package says ISC) | Resume interrupted streamed AI responses | METATRON¹⁰⁰, SCALVS.ai | Keep notice | ✅ |
| vercel/flags | MIT | Feature-flag SDK | Site, all apps | MIT; `prepare` script | ✅ |
| vercel/ai, vercel/chatbot | NOASSERTION (custom text) | — | — | Read the license before use | ⚠️ |
| palantir/aip-community-registry | No root LICENSE on main (GitHub label says Apache-2.0) | — | — | Unverified, so treat as do-not-copy | 🚫 |

Not cloned (large) but permissive and worth adding as dependencies: `microsoft/onnxruntime` (MIT, edge inference), `microsoft/monaco-editor` (MIT, editor for :\ARCHITECT\), `facebookresearch/faiss` (MIT, vector search), `huggingface/transformers.js` (Apache-2.0, in-browser models), `huggingface/lerobot` (Apache-2.0, robot learning for SLUG/DAEMON), `google/or-tools` (Apache-2.0, routing for DAEMON/POLLEN missions), `google/gvisor` (Apache-2.0, container sandbox), `cloudflare/cloudflared` (Apache-2.0, tunnels).
