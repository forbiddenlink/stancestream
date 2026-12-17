# Changelog

## [1.4.7](https://github.com/forbiddenlink/stancestream/compare/v1.4.6...v1.4.7) (2026-12-17)


### Bug Fixes

* **deps:** patch vite and semver advisories ([#218](https://github.com/forbiddenlink/stancestream/issues/218)) ([dc8be7c](https://github.com/forbiddenlink/stancestream/commit/dc8be7c65dac8234448fbf5c85017893807e3773))
* remove unused socket.ts that breaks typecheck ([#219](https://github.com/forbiddenlink/stancestream/issues/219)) ([d772c5f](https://github.com/forbiddenlink/stancestream/commit/d772c5fb4f9cd9bbed44e07b803ba9557609d33e))

## [1.4.6](https://github.com/forbiddenlink/stancestream/compare/v1.4.5...v1.4.6) (2026-12-14)


### Bug Fixes

* **deps:** raise glob override floor to 14.0.6 to clear Dependabot alerts ([#216](https://github.com/forbiddenlink/stancestream/issues/216)) ([7bf15f3](https://github.com/forbiddenlink/stancestream/commit/7bf15f3e8c3e98f186e91a08adbcd18239b7af9b))

## [1.4.5](https://github.com/forbiddenlink/stancestream/compare/v1.4.4...v1.4.5) (2026-12-08)


### Bug Fixes

* **deps:** raise minimatch override floor to 11.0.10 ([#214](https://github.com/forbiddenlink/stancestream/issues/214)) ([32f2840](https://github.com/forbiddenlink/stancestream/commit/32f28409e3caa4a1b46b3542cb95624d707d33d8))

## [1.4.4](https://github.com/forbiddenlink/stancestream/compare/v1.4.3...v1.4.4) (2026-12-07)


### Bug Fixes

* **deps:** raise engine.io, mongoose and ws override floor to the patched release ([#213](https://github.com/forbiddenlink/stancestream/issues/213)) ([ba08a28](https://github.com/forbiddenlink/stancestream/commit/ba08a2859f6a27d446bea8d01bc2749b9587be7c))
* **release:** request workflows permission on the release app token ([#211](https://github.com/forbiddenlink/stancestream/issues/211)) ([6833fef](https://github.com/forbiddenlink/stancestream/commit/6833fef2adb21ff10ef09e21cbdc122473b19fdd))

## [1.4.3](https://github.com/forbiddenlink/stancestream/compare/v1.4.2...v1.4.3) (2026-12-06)


### Bug Fixes

* **deps:** override cross-spawn to 7.1.x for GHSA-ghv9-86vm-4v8m ([#208](https://github.com/forbiddenlink/stancestream/issues/208)) ([a6e3386](https://github.com/forbiddenlink/stancestream/commit/a6e3386a5020907800639d99ba40375d2c52945f))

## [1.4.2](https://github.com/forbiddenlink/stancestream/compare/v1.4.1...v1.4.2) (2026-12-06)


### Bug Fixes

* **deps:** raise cross-spawn floor to 7.1.1 for GHSA-w3gc-668g-rf8f ([#206](https://github.com/forbiddenlink/stancestream/issues/206)) ([dfef8fa](https://github.com/forbiddenlink/stancestream/commit/dfef8fa34ee63cf6b1d94c55e0bac35952e8a67e))

## [1.4.1](https://github.com/forbiddenlink/stancestream/compare/v1.4.0...v1.4.1) (2026-12-06)


### Bug Fixes

* **deps:** raise cross-spawn floor for ghsa-ghv9-86vm-4v8m ([#204](https://github.com/forbiddenlink/stancestream/issues/204)) ([d1d5031](https://github.com/forbiddenlink/stancestream/commit/d1d503144eff4d0a4ec4bd515254ef60e9931ccf))

## [1.4.0](https://github.com/forbiddenlink/stancestream/compare/v1.3.5...v1.4.0) (2026-12-01)


### Features

* **home:** scoreboard and scrubbable stance rope in Oswald ([#202](https://github.com/forbiddenlink/stancestream/issues/202)) ([f9bea8a](https://github.com/forbiddenlink/stancestream/commit/f9bea8a3ee51ac525287db5b8c87a5b1ed202f3d))

## [1.3.5](https://github.com/forbiddenlink/stancestream/compare/v1.3.4...v1.3.5) (2026-11-28)


### Bug Fixes

* **security:** resolve CodeQL alerts (prompt injection, format string, logging) ([#198](https://github.com/forbiddenlink/stancestream/issues/198)) ([d84775f](https://github.com/forbiddenlink/stancestream/commit/d84775f70ecbd07c424549179614baaf30f7fad9))

## [1.3.4](https://github.com/forbiddenlink/stancestream/compare/v1.3.3...v1.3.4) (2026-11-27)


### Bug Fixes

* **frontend:** platform panels, intro dismiss, turn labels, phone type scale ([#194](https://github.com/forbiddenlink/stancestream/issues/194)) ([6744cc7](https://github.com/forbiddenlink/stancestream/commit/6744cc792768faf313f47d6dce980792567685d5))
* **server:** register 404 and error handlers after every route ([#196](https://github.com/forbiddenlink/stancestream/issues/196)) ([f88a61f](https://github.com/forbiddenlink/stancestream/commit/f88a61fb5e4a0309004d477cb5f17a017ff5f19e))

## [1.3.3](https://github.com/forbiddenlink/stancestream/compare/v1.3.2...v1.3.3) (2026-11-25)


### Bug Fixes

* **openai:** move off gpt-4o-mini before its 2027-01-14 shutdown ([#191](https://github.com/forbiddenlink/stancestream/issues/191)) ([8f6d2a9](https://github.com/forbiddenlink/stancestream/commit/8f6d2a9142fca62f7d17c89af694a92f541474cf))
* **render:** stop pinning OPENAI_MODEL to retired gpt-4 ([#193](https://github.com/forbiddenlink/stancestream/issues/193)) ([7b39945](https://github.com/forbiddenlink/stancestream/commit/7b3994509c739813fbbff20528879d51b1a0437f))

## [1.3.2](https://github.com/forbiddenlink/stancestream/compare/v1.3.1...v1.3.2) (2026-11-20)


### Bug Fixes

* deliver debate summaries safely and surface rejection ([#190](https://github.com/forbiddenlink/stancestream/issues/190)) ([73d6096](https://github.com/forbiddenlink/stancestream/commit/73d6096f5f6c208494c605695770f39ee7803ae5))
* **deps:** resolve the minimatch advisory findings ([#188](https://github.com/forbiddenlink/stancestream/issues/188)) ([641bff1](https://github.com/forbiddenlink/stancestream/commit/641bff1258752b609a921439ceb171b9342dfdb8))

## [1.3.1](https://github.com/forbiddenlink/stancestream/compare/v1.3.0...v1.3.1) (2026-11-15)


### Bug Fixes

* **frontend:** show missing sentiment confidence as unavailable, not 0.00 ([#184](https://github.com/forbiddenlink/stancestream/issues/184)) ([3ee5e5d](https://github.com/forbiddenlink/stancestream/commit/3ee5e5df5e459e37667946006772372a802d34bb))

## [1.3.0](https://github.com/forbiddenlink/stancestream/compare/v1.2.2...v1.3.0) (2026-11-14)


### Features

* **home:** debate record home, live app moves to /arena ([#172](https://github.com/forbiddenlink/stancestream/issues/172)) ([4cb1c55](https://github.com/forbiddenlink/stancestream/commit/4cb1c552bfdd20b618ffb3de1b1e80ab584777ec))


### Bug Fixes

* broadcast a stance update every turn (undeclared 'turn' dropped them) ([#183](https://github.com/forbiddenlink/stancestream/issues/183)) ([c3f44f1](https://github.com/forbiddenlink/stancestream/commit/c3f44f1378a45d0f60197548cd1b0e1d356a3e65))
* **cache:** require 0.85 similarity for a semantic cache hit ([#171](https://github.com/forbiddenlink/stancestream/issues/171)) ([fec6157](https://github.com/forbiddenlink/stancestream/commit/fec615799e51459cc5aff340d97853c03fc70099))
* **deps:** raise @hono/node-server, hono override floors to patched versions ([#174](https://github.com/forbiddenlink/stancestream/issues/174)) ([0b1f086](https://github.com/forbiddenlink/stancestream/commit/0b1f0861f764c9d11f9330a307fc327d28c6b25b))
* **deps:** raise basic-ftp override floor to 6.2.4 ([#175](https://github.com/forbiddenlink/stancestream/issues/175)) ([ce0c328](https://github.com/forbiddenlink/stancestream/commit/ce0c32883e059030b0f45de45620fb63c2c54867))
* **deps:** raise fast-xml-parser and node-forge override floors ([#168](https://github.com/forbiddenlink/stancestream/issues/168)) ([1ceaf4e](https://github.com/forbiddenlink/stancestream/commit/1ceaf4e2c619d0a039e54cbb9d4679f5fd9f0089))
* **home:** remove hardcoded marketing numbers ([#170](https://github.com/forbiddenlink/stancestream/issues/170)) ([6da4d93](https://github.com/forbiddenlink/stancestream/commit/6da4d939e5c535c8026645aacf5ef17adbf4308a))
* honest feature state (stance history fallback, fact checks off copy) ([#182](https://github.com/forbiddenlink/stancestream/issues/182)) ([1690265](https://github.com/forbiddenlink/stancestream/commit/1690265a96f2ec46674f2e0207c00c45f7ffe900))
* key moments load, cache hit rate percent, platform API host ([#179](https://github.com/forbiddenlink/stancestream/issues/179)) ([cbf7c47](https://github.com/forbiddenlink/stancestream/commit/cbf7c47464e7570cab4339324180b9cd55c06a29))
* prod fallback turns (deprecated gpt-4, Socket already opened, Upstash FT/TS/JSON paths) ([#180](https://github.com/forbiddenlink/stancestream/issues/180)) ([a2ebc45](https://github.com/forbiddenlink/stancestream/commit/a2ebc453bfff974d4b9dc8b4ef9860c3994e34c4))
* **spend:** cap concurrent debate loops and namespace spend counter keys ([#178](https://github.com/forbiddenlink/stancestream/issues/178)) ([c6be4f6](https://github.com/forbiddenlink/stancestream/commit/c6be4f6d4725196105f672ec8bd18531d23031f1))
* surface AI model failures instead of storing a fallback turn ([#181](https://github.com/forbiddenlink/stancestream/issues/181)) ([168aa4e](https://github.com/forbiddenlink/stancestream/commit/168aa4eea2025e3fcee77bfaab5bf78f6b6dcc4f))

## [1.2.2](https://github.com/forbiddenlink/stancestream/compare/v1.2.1...v1.2.2) (2026-11-11)


### Bug Fixes

* **deps:** pin patched transitive versions for open Dependabot alerts ([#167](https://github.com/forbiddenlink/stancestream/issues/167)) ([f388978](https://github.com/forbiddenlink/stancestream/commit/f38897804f4e7737e894ee42eaef6a5af92c0b47))
* **observability:** move Langfuse tracing to SDK v6 before v4 cutover ([#165](https://github.com/forbiddenlink/stancestream/issues/165)) ([ce16b65](https://github.com/forbiddenlink/stancestream/commit/ce16b65c458f3a991feeb52587d91c8a052468af))

## [1.2.1](https://github.com/forbiddenlink/stancestream/compare/v1.2.0...v1.2.1) (2026-11-05)


### Bug Fixes

* **deps:** add node-forge &gt;=1.4.1 &lt;2 override ([#163](https://github.com/forbiddenlink/stancestream/issues/163)) ([b47f114](https://github.com/forbiddenlink/stancestream/commit/b47f114c38b0008fd87139e70ef289f960856cbb))

## [1.2.0](https://github.com/forbiddenlink/stancestream/compare/v1.1.6...v1.2.0) (2026-11-04)


### Features

* **ui:** redesign around a live stance rail in vermilion on oxblood ([#161](https://github.com/forbiddenlink/stancestream/issues/161)) ([e052d1b](https://github.com/forbiddenlink/stancestream/commit/e052d1b8148630551c7ee0b16723d11561a66ab9))


### Bug Fixes

* **deps:** raise follow-redirects floor to patched 1.16.2 ([#157](https://github.com/forbiddenlink/stancestream/issues/157)) ([2041049](https://github.com/forbiddenlink/stancestream/commit/20410495ab5a793bda596a8cf8089e1e781cc220))
* **security:** escape the debate summary before writing it into the popup ([#162](https://github.com/forbiddenlink/stancestream/issues/162)) ([9adf60d](https://github.com/forbiddenlink/stancestream/commit/9adf60d98c916a353aa364850a866f9330601340))

## [1.1.6](https://github.com/forbiddenlink/stancestream/compare/v1.1.5...v1.1.6) (2026-10-31)


### Bug Fixes

* **dashboard:** remove invented uptime tile and random module metrics ([#153](https://github.com/forbiddenlink/stancestream/issues/153)) ([93e80ec](https://github.com/forbiddenlink/stancestream/commit/93e80ecd1d245651c3fa8eaac03752ed9123f94f))
* **dashboard:** show real metrics or an unavailable state, never invented numbers ([#155](https://github.com/forbiddenlink/stancestream/issues/155)) ([733685e](https://github.com/forbiddenlink/stancestream/commit/733685ebdb9fa120fb37ab4317f5623aeb0a1790))
* drop the enterprise-grade label from the cache line ([#156](https://github.com/forbiddenlink/stancestream/issues/156)) ([690ae20](https://github.com/forbiddenlink/stancestream/commit/690ae20beb13ebd0a22cbcbdab68ea519b448610))

## [1.1.5](https://github.com/forbiddenlink/stancestream/compare/v1.1.4...v1.1.5) (2026-10-29)


### Bug Fixes

* **deps:** raise qs override floor to 6.16.1 ([#150](https://github.com/forbiddenlink/stancestream/issues/150)) ([ef370d8](https://github.com/forbiddenlink/stancestream/commit/ef370d857a6335129609109d4e7944c0a58f949c))
* **deps:** raise systeminformation and @hono/node-server override floors ([#152](https://github.com/forbiddenlink/stancestream/issues/152)) ([2f3579a](https://github.com/forbiddenlink/stancestream/commit/2f3579ac98de39df87a125ca6b2f70e8292bb19a))

## [1.1.4](https://github.com/forbiddenlink/stancestream/compare/v1.1.3...v1.1.4) (2026-10-27)


### Bug Fixes

* **deps:** move trigger.dev to 4.8.1 and patch body-parser 2 and deepmerge-ts ([#148](https://github.com/forbiddenlink/stancestream/issues/148)) ([fb9e017](https://github.com/forbiddenlink/stancestream/commit/fb9e0171ffa8948d434982e3b351ca250685c372))
* **deps:** raise transitive override floors to patched versions ([#146](https://github.com/forbiddenlink/stancestream/issues/146)) ([ccd16f3](https://github.com/forbiddenlink/stancestream/commit/ccd16f36170067236ff8100017873f088f4cb370))

## [1.1.3](https://github.com/forbiddenlink/stancestream/compare/v1.1.2...v1.1.3) (2026-10-20)


### Bug Fixes

* **deps:** override follow-redirects to 1.16.1 to clear two high advisories ([#140](https://github.com/forbiddenlink/stancestream/issues/140)) ([f7f7cd9](https://github.com/forbiddenlink/stancestream/commit/f7f7cd9c21eb5f2ef82de5c63894156de3dec222))

## [1.1.2](https://github.com/forbiddenlink/stancestream/compare/v1.1.1...v1.1.2) (2026-10-20)


### Bug Fixes

* **deps:** cap unbounded pnpm overrides at the next major ([#138](https://github.com/forbiddenlink/stancestream/issues/138)) ([1b5e5bc](https://github.com/forbiddenlink/stancestream/commit/1b5e5bc55e232bf149ea4dcd439ac6481dfc52f3))
* **deps:** override http-cache-semantics to 4.3.0 for GHSA-ch52-4w7c-c8xp ([#136](https://github.com/forbiddenlink/stancestream/issues/136)) ([1243b5f](https://github.com/forbiddenlink/stancestream/commit/1243b5f1249d841d357e1b9903b2c5082c38867b))

## [1.1.1](https://github.com/forbiddenlink/stancestream/compare/v1.1.0...v1.1.1) (2026-10-19)


### Bug Fixes

* **deps:** clear transitive CVEs with bounded overrides ([#131](https://github.com/forbiddenlink/stancestream/issues/131)) ([7052b68](https://github.com/forbiddenlink/stancestream/commit/7052b686bd695a6cad99409b1bdb8e15ad9181f5))
* **deps:** pin fast-copy and joi to the patched releases ([#135](https://github.com/forbiddenlink/stancestream/issues/135)) ([c5a206b](https://github.com/forbiddenlink/stancestream/commit/c5a206b0685cbee94e38b796465574cb5c0e1ca7))

## [1.1.0](https://github.com/forbiddenlink/stancestream/compare/v1.0.7...v1.1.0) (2026-10-13)


### Features

* add opt-in promptfoo evals for the four debate agent prompts ([#125](https://github.com/forbiddenlink/stancestream/issues/125)) ([f22c243](https://github.com/forbiddenlink/stancestream/commit/f22c243f7db64492ce8588dca6a43977fcbdaad7))


### Bug Fixes

* **api:** cap OpenAI spend from unauthenticated debate routes ([#130](https://github.com/forbiddenlink/stancestream/issues/130)) ([f7fdb7a](https://github.com/forbiddenlink/stancestream/commit/f7fdb7a507a8e8b90d3deac91febcfbdc8b8605d))
* **deps:** apply override fix plan ([#120](https://github.com/forbiddenlink/stancestream/issues/120)) ([0d58993](https://github.com/forbiddenlink/stancestream/commit/0d5899387f190d7bca2f7d2a6a6657f2deab69b8))
* **deps:** raise shell-quote floor to 1.11.0 and pin proxy-addr &gt;=2.0.8 ([#128](https://github.com/forbiddenlink/stancestream/issues/128)) ([441eb4a](https://github.com/forbiddenlink/stancestream/commit/441eb4a6d6a1fa4a06d54a42675a35b529beedd9))
* **deps:** raise stale override floors ([#119](https://github.com/forbiddenlink/stancestream/issues/119)) ([5fa5e53](https://github.com/forbiddenlink/stancestream/commit/5fa5e53fb4362228b841b1d2b225c355c3f5ad0b))

## [1.0.7](https://github.com/forbiddenlink/stancestream/compare/v1.0.6...v1.0.7) (2026-09-28)


### Bug Fixes

* **scorer:** parse the PRO SCORE/CON SCORE format the prompt asks for ([#115](https://github.com/forbiddenlink/stancestream/issues/115)) ([4c4572a](https://github.com/forbiddenlink/stancestream/commit/4c4572ab6d0b9fc97c016310edf717b8eafa729a))

## [1.0.6](https://github.com/forbiddenlink/stancestream/compare/v1.0.5...v1.0.6) (2026-09-21)


### Bug Fixes

* **config:** print which env var is invalid instead of crashing ([#113](https://github.com/forbiddenlink/stancestream/issues/113)) ([70a03d6](https://github.com/forbiddenlink/stancestream/commit/70a03d6e7e0c1c50ba1680d54fb10d154a8c0106))
* **config:** restore env validation API dropped by zod rewrite ([#112](https://github.com/forbiddenlink/stancestream/issues/112)) ([eb370f7](https://github.com/forbiddenlink/stancestream/commit/eb370f7e1c9a0c18d356e0f68e8e01b16c7b3cad))
* **deps:** patch csv-parse for GHSA-8cw4-87c7-c6xx ([#108](https://github.com/forbiddenlink/stancestream/issues/108)) ([68f7aff](https://github.com/forbiddenlink/stancestream/commit/68f7affa3b08e1bedb5d7ae8ee1e1d25d6ce619f))

## [1.0.5](https://github.com/forbiddenlink/stancestream/compare/v1.0.4...v1.0.5) (2026-09-09)


### Bug Fixes

* **deps:** raise stale override floor(s) to the current patch ([#95](https://github.com/forbiddenlink/stancestream/issues/95)) ([d3b379f](https://github.com/forbiddenlink/stancestream/commit/d3b379f11721c472c7e8f21a38a84da2649b7018))
* **deps:** record the frontend overrides in its lockfile ([f6f8527](https://github.com/forbiddenlink/stancestream/commit/f6f8527299b4db283672e55d4f572421fb9e9006))
* keep frontend lifecycle stable under hooks lint rules ([#103](https://github.com/forbiddenlink/stancestream/issues/103)) ([405f0ad](https://github.com/forbiddenlink/stancestream/commit/405f0ad9599ec39e9bd31c8f45ff8fb9ecdd1d07))
* replace fabricated telemetry and repair frontend lifecycle ([#101](https://github.com/forbiddenlink/stancestream/issues/101)) ([15984ae](https://github.com/forbiddenlink/stancestream/commit/15984aec12fb5751c06ec087acc7e41ebc100573))
* **security:** pin browserslist off the open HIGH advisories ([#96](https://github.com/forbiddenlink/stancestream/issues/96)) ([d08b608](https://github.com/forbiddenlink/stancestream/commit/d08b60889bf084040a06ad929a2a1c9886c8defa))
* **security:** pin transitive dependencies off their open advisories ([#97](https://github.com/forbiddenlink/stancestream/issues/97)) ([481476c](https://github.com/forbiddenlink/stancestream/commit/481476cd319fc151c2a8b8305a825dde2dc65a90))

## [1.0.4](https://github.com/forbiddenlink/stancestream/compare/v1.0.3...v1.0.4) (2026-09-03)


### Bug Fixes

* **docker:** delete the dead pnpm-workspace.yaml and pin pnpm's version ([4a3a1f6](https://github.com/forbiddenlink/stancestream/commit/4a3a1f6e496a57131802ef8f6489fd958a37337c))

## [1.0.3](https://github.com/forbiddenlink/stancestream/compare/v1.0.2...v1.0.3) (2026-09-02)


### Bug Fixes

* **ci:** let pnpm/action-setup read the version from packageManager ([bf0dc45](https://github.com/forbiddenlink/stancestream/commit/bf0dc45ceca182c76006c7d85f4a84c3e5d7fab6))
* **ci:** let pnpm/action-setup read the version from packageManager ([3dfdd6d](https://github.com/forbiddenlink/stancestream/commit/3dfdd6d3924749588411e8c9179cca0b0696d5fb))

## [1.0.2](https://github.com/forbiddenlink/stancestream/compare/v1.0.1...v1.0.2) (2026-08-29)


### Bug Fixes

* **deps:** move resolution overrides to package.json and add missing patches ([#63](https://github.com/forbiddenlink/stancestream/issues/63)) ([e7b01c0](https://github.com/forbiddenlink/stancestream/commit/e7b01c0d1a408ed8946202c81224e3e28a916cda))

## [1.0.1](https://github.com/forbiddenlink/stancestream/compare/v1.0.0...v1.0.1) (2026-08-29)


### Bug Fixes

* **ci:** pass --ignore-workspace to frontend pnpm install ([#61](https://github.com/forbiddenlink/stancestream/issues/61)) ([a4336a0](https://github.com/forbiddenlink/stancestream/commit/a4336a0d20825c4e28d588d314b0c79596ed3877))

## 1.0.0 (2026-08-16)


### Features

* Add advanced Redis demo features for contest submission ([0bf237d](https://github.com/forbiddenlink/stancestream/commit/0bf237d18391ea86eb1296f08a54fe880f256f07))
* add Langfuse observability for LangGraph debate orchestration ([c32e027](https://github.com/forbiddenlink/stancestream/commit/c32e02740c90065fa0b737c6a031dd412e914cec))
* Add Live Performance Metrics Overlay - Mission Control Dashboard ([d7f2cb7](https://github.com/forbiddenlink/stancestream/commit/d7f2cb73770282f3ff78a460bd8dcb6a91e4dbec))
* add semantic caching with topic-aware Redis Vector search ([0e212d7](https://github.com/forbiddenlink/stancestream/commit/0e212d76741b3ddda25426fce9838a8932ef9588))
* added key moments detection system ([c106d96](https://github.com/forbiddenlink/stancestream/commit/c106d962230606ba319d5f9a4e5c6066f56ec68f))
* added stance elovution chart and sparkline ([fe78e74](https://github.com/forbiddenlink/stancestream/commit/fe78e74d8fc5f5eca595c84a2f6471fd8e90b82f))
* application updates ([62b42cd](https://github.com/forbiddenlink/stancestream/commit/62b42cdc3cbe513abb801ce2bc39cb405a7a88b3))
* broadcast-arena visual system ([01c3d1b](https://github.com/forbiddenlink/stancestream/commit/01c3d1ba40f41dd6fafb775e746a687a41c073e8))
* Complete documentation consolidation & system validation ([6054525](https://github.com/forbiddenlink/stancestream/commit/60545252bad7366c3e4cd289bdbeecc22e5c487e))
* Complete professional icon system and comprehensive documentation updates ([51a400b](https://github.com/forbiddenlink/stancestream/commit/51a400b625442160aee53cfbf238317830a16c5a))
* Complete technical improvements and final polish ([ace3fed](https://github.com/forbiddenlink/stancestream/commit/ace3fed186308d6b9b0bfe3516b2469a010b087f))
* Complete technical improvements and final polish ([26b65bd](https://github.com/forbiddenlink/stancestream/commit/26b65bd39ec28f1ba984281facaae8e2152a5ea2))
* enhance test suite with improved rate limit handling and edge cases [RED-63] ([4c57ba0](https://github.com/forbiddenlink/stancestream/commit/4c57ba072cceacc6bc8201a96d7bd633406d0299))
* Enhanced mode selector with colorful compact buttons ([782fd21](https://github.com/forbiddenlink/stancestream/commit/782fd210575bef0be0de9d155212400023da9125))
* enhanced value demo ([f1f2e3e](https://github.com/forbiddenlink/stancestream/commit/f1f2e3efb741f855edc79f984a0ecf3f21847049))
* **frontend:** add same-origin HTTP option + Vercel serverless proxy for API in previews ([d9cd6be](https://github.com/forbiddenlink/stancestream/commit/d9cd6be3592c27872689b754f93e2443a990bbff))
* implement unified design system with Matrix terminal aesthetic ([baabdcb](https://github.com/forbiddenlink/stancestream/commit/baabdcb99f553a233493bb3db27a39ab1c107a0c))
* Professional UI component library with enhanced design system ([9a41fc4](https://github.com/forbiddenlink/stancestream/commit/9a41fc4dfe6091d1d823f3dda5bf98954d5108fa))
* sematic cache engine , doc update ([d68574a](https://github.com/forbiddenlink/stancestream/commit/d68574a685ee739165a9634671867dcb33297468))
* **sentry:** instrument frontend + backend ([7b7a7cc](https://github.com/forbiddenlink/stancestream/commit/7b7a7cc33c1415a5edd150d80810cd6f8bd38f3d))
* Updated branding assets with new favicon and OG image ([034c154](https://github.com/forbiddenlink/stancestream/commit/034c1540bb2b1cfef604a46d323aa972f606592b))


### Bug Fixes

* add pnpm.overrides for critical/high CVEs (form-data, braces, cross-spawn, picomatch, flatted, minimatch, seroval) ([4fc2e1e](https://github.com/forbiddenlink/stancestream/commit/4fc2e1e1961befaf7f124a705137ae4c819a5d75))
* add production API URL fallback for Vercel builds ([3d6bb28](https://github.com/forbiddenlink/stancestream/commit/3d6bb28822e2510574f45a85743bcde5728e2340))
* add Redis service to render.yaml with proper environment configuration ([4d33b46](https://github.com/forbiddenlink/stancestream/commit/4d33b465e4ea68db45f0faac0de58624968ac8bc))
* add required maxDuration to TriggerConfig ([63af3aa](https://github.com/forbiddenlink/stancestream/commit/63af3aab53c46d3cc77713ab33f8a58ed69220b2))
* **api:** allow Vercel preview domains via CORS; remove stray token in /api/stats/redis\n\n- Allow https *.vercel.app in CORS and optional CORS_ALLOWLIST env\n- Keep localhost dev ports\n- Clean up logging typo in stats endpoint\n\nCo-Authored-By: Warp &lt;agent@warp.dev&gt; ([9373191](https://github.com/forbiddenlink/stancestream/commit/937319191dbdbcb1a2bc5a3bdcb6ab21ecfc16aa))
* cap cookie override below v2 to restore @supabase/ssr build ([bd1302f](https://github.com/forbiddenlink/stancestream/commit/bd1302f7535c615edc8dc5ebe720f34b4d0b4a0d))
* configure Vercel build and relax CSP for fonts/scripts ([73cde42](https://github.com/forbiddenlink/stancestream/commit/73cde42d3f690638e64aceb01453d9ca788e1bf8))
* control button responsiveness ([cbd7326](https://github.com/forbiddenlink/stancestream/commit/cbd7326f9e26e28dbc4a53b6b614b0bb76f7e129))
* **deploy:** scope path-to-regexp override to express; detach blueprint from deleted Redis ([cf8e4d0](https://github.com/forbiddenlink/stancestream/commit/cf8e4d0843e2bf461d6bfa57ad565169f0292b63))
* **deps:** bump security overrides to patched versions ([cbc2719](https://github.com/forbiddenlink/stancestream/commit/cbc2719d3f25201cff2957f3616a2eb205e696a9))
* **deps:** converge security overrides to patched versions ([1638106](https://github.com/forbiddenlink/stancestream/commit/1638106eeb46d0b822fcb7f7b076234d749c583c))
* **deps:** patch CRITICAL+HIGH Dependabot security alerts ([0779438](https://github.com/forbiddenlink/stancestream/commit/07794387dd752e0f7dd90ff61d615261ca5e6695))
* **deps:** patch rollup HIGH alert in frontend (4.56.0 → 4.62.0) ([d3d9fb1](https://github.com/forbiddenlink/stancestream/commit/d3d9fb1c24e2d7ad4011d3b74bd5472b84c40e2c))
* don't shut down server on unhandledRejection ([2a36dd6](https://github.com/forbiddenlink/stancestream/commit/2a36dd6003dd0bc13d519f1cc027cb0e9f2e5021))
* eliminate flashing popup on page load ([276618d](https://github.com/forbiddenlink/stancestream/commit/276618dd2a26638a2bf50763f831998222d58792))
* Express 5 compatibility for catch-all 404 route ([5414d42](https://github.com/forbiddenlink/stancestream/commit/5414d42fd142be53bb803513700a972a11958a5a))
* graceful cache initialization and redis docker config ([b92ee77](https://github.com/forbiddenlink/stancestream/commit/b92ee7747dc2c9e9f640397917d9fdd54cfb2037))
* harden security and replace blocking Redis KEYS with SCAN ([4182610](https://github.com/forbiddenlink/stancestream/commit/418261030b74e99662600424fb9499e0b36c83fd))
* header responsiveness ([7957c67](https://github.com/forbiddenlink/stancestream/commit/7957c675dd9ebfea29b9aa2590d78ba995137496))
* increase rate limit to 200/min and fix intro modal visibility ([b593fac](https://github.com/forbiddenlink/stancestream/commit/b593face37513b6f3fa463988650f77474cf866d))
* layout ([e37c938](https://github.com/forbiddenlink/stancestream/commit/e37c938d0d46d51775e877303a43c49fa0322469))
* loading states ([1c7cee2](https://github.com/forbiddenlink/stancestream/commit/1c7cee2d7d7d30330e5ec8e1978d2fa6e2913780))
* patch 17 security vulnerabilities ([c664c03](https://github.com/forbiddenlink/stancestream/commit/c664c0304ed9bdad76adf334f091b7de267c5f96))
* patch libssl3/libcrypto3 CVEs in Alpine base images ([b42aaba](https://github.com/forbiddenlink/stancestream/commit/b42aaba4a7eda67cdf3b1d52cb3a9aab5fe75fc8))
* pin express to 4.x to restore working deploy ([afdca48](https://github.com/forbiddenlink/stancestream/commit/afdca48c8dfadba41686951c58e021458e86c406))
* pin protobufjs to ^7.6.1 + remove stale package-lock.json (CVSS 9.8) ([#22](https://github.com/forbiddenlink/stancestream/issues/22)) ([3dbc635](https://github.com/forbiddenlink/stancestream/commit/3dbc6358d8fce52d7915b77bbefa8c93552b78d1))
* Redis client management and API endpoint routing - Replaced direct Redis client usage with redisManager in enhancedAI.js - Fixed /api/contest/live-metrics endpoint routing - Corrected error handler middleware placement ([a5112a7](https://github.com/forbiddenlink/stancestream/commit/a5112a75d50071a5d5a8b54417b6c0dda0e5dc78))
* regenerate frontend pnpm lockfile to sync globals version specifier ([5dfc060](https://github.com/forbiddenlink/stancestream/commit/5dfc06077cb97a67b1e613da300effa4b8c77952))
* regenerate pnpm lockfile after override changes ([f211294](https://github.com/forbiddenlink/stancestream/commit/f211294b427bb00d82399566ea5c6bb2e99253ba))
* relax CSP to allow Vercel live framing ([f37d76e](https://github.com/forbiddenlink/stancestream/commit/f37d76e88009d2d5fc9ae595cf88faf735575c85))
* resolve all ESLint errors for clean build ([774988c](https://github.com/forbiddenlink/stancestream/commit/774988cf4c196ec5953e6115118567af520d1ef8))
* resolve CI security scan failure and patch axios vulnerability ([1dd9968](https://github.com/forbiddenlink/stancestream/commit/1dd9968c29af4f8b92d90dbc694079f2267601bb))
* resolve langchain peer dep conflict and remove separate openai install step ([7f7acd3](https://github.com/forbiddenlink/stancestream/commit/7f7acd36742988e6f12b0d06b2e9adc409102c0b))
* resolve race condition causing false "Backend ERROR" status ([ace8fac](https://github.com/forbiddenlink/stancestream/commit/ace8fac027e777df18ece94a837fd186d715964b))
* **security:** pin transitive deps to patched versions (Dependabot high alerts) ([6ad9214](https://github.com/forbiddenlink/stancestream/commit/6ad9214eecefb75bd61e1cd4410c44d90646c901))
* **server:** make graceful shutdown idempotent and exit clean on SIGTERM ([464a330](https://github.com/forbiddenlink/stancestream/commit/464a3304e5a7a6e85b1e2e11aed833e3d00bc801))
* stop 500s from req.query reassignment + rate-limit keyGenerator ([b68676e](https://github.com/forbiddenlink/stancestream/commit/b68676e883e100db2869dc9313b848a6139a5d89))
* stop daily Render restart from unhandled Redis socket drops ([42d6e46](https://github.com/forbiddenlink/stancestream/commit/42d6e46adb973a0f801efdf3cb55418641338c87))
* sync frontend lockfile with @sentry/react dependency ([e871993](https://github.com/forbiddenlink/stancestream/commit/e87199378be32234183ca433311c623d3c76e829))
* update render.yaml to resolve build issues ([a9fffa6](https://github.com/forbiddenlink/stancestream/commit/a9fffa649882b3e966ab0a8015dab903970fd562))
* **ws:** add heartbeat + maxPayload + correct render.yaml buildFilter ([83e3190](https://github.com/forbiddenlink/stancestream/commit/83e31905732aed68d283ed4f23637ff73590fc9d))
