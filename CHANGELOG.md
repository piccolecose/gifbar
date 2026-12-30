# Changelog

## [2.4.0](https://github.com/piccolecose/gifbar/compare/v2.3.4...v2.4.0) (2026-12-30)


### Features

* **updater:** prompt before installing updates and add Check for updates to the tray ([#362](https://github.com/piccolecose/gifbar/issues/362)) ([dd4307c](https://github.com/piccolecose/gifbar/commit/dd4307c8aefda3f40f8f0cad2a442566c8641db6))


### Dependencies & Build

* **deps:** bump the npm group across 2 directories with 2 updates ([#360](https://github.com/piccolecose/gifbar/issues/360)) ([63376f1](https://github.com/piccolecose/gifbar/commit/63376f16a8b1337d903e674386b282412aa49ed6))

## [2.3.4](https://github.com/piccolecose/gifbar/compare/v2.3.3...v2.3.4) (2026-12-24)


### Bug Fixes

* **deps:** bump e2e minimatch to 11.0.18 to clear high alert ([#343](https://github.com/piccolecose/gifbar/issues/343)) ([26d326b](https://github.com/piccolecose/gifbar/commit/26d326b8f1cb6911c406d18a2348e2a0cd9d8d0c))
* ignore stale search results and reset the copied timer ([#352](https://github.com/piccolecose/gifbar/issues/352)) ([e263126](https://github.com/piccolecose/gifbar/commit/e263126c9f228bd14793205c7fa099c610baa117))
* tighten webview permissions, check downloads are GIFs, cap search length ([#356](https://github.com/piccolecose/gifbar/issues/356)) ([c5f750a](https://github.com/piccolecose/gifbar/commit/c5f750a74217c84743cc8e5fc5fbf88e6fb9f861))
* **tray:** place the popup under the tray icon, dismiss it after copy, copy the GIF file on Linux ([#344](https://github.com/piccolecose/gifbar/issues/344)) ([4c6a972](https://github.com/piccolecose/gifbar/commit/4c6a97218a8d8a819b1b5cd8f1a461b9c9971d99))


### Performance

* copy a smaller GIF rendition ([#354](https://github.com/piccolecose/gifbar/issues/354)) ([69dfa64](https://github.com/piccolecose/gifbar/commit/69dfa642e8354e5206ad84ff6a142615037ed414))
* reuse one HTTP client and skip redundant work on copy ([#353](https://github.com/piccolecose/gifbar/issues/353)) ([479f5a9](https://github.com/piccolecose/gifbar/commit/479f5a9c1c32d2ed05fbbd64d212c014a36176f6))


### Dependencies & Build

* **deps:** bump @wdio/local-runner from 9.33.1 to 10.2.0 in /e2e ([#339](https://github.com/piccolecose/gifbar/issues/339)) ([fe22ab1](https://github.com/piccolecose/gifbar/commit/fe22ab1e62b2a9eebf086bdaa81d2abac87eef95))
* **deps:** bump @wdio/spec-reporter from 9.33.1 to 10.2.0 in /e2e ([#338](https://github.com/piccolecose/gifbar/issues/338)) ([fc9cc03](https://github.com/piccolecose/gifbar/commit/fc9cc03c524cab5c3e6bb8994a418967bc63629a))
* **deps:** bump the cargo group in /src-tauri with 5 updates ([#336](https://github.com/piccolecose/gifbar/issues/336)) ([671ba82](https://github.com/piccolecose/gifbar/commit/671ba820bb5be8e264f48f3225bb523d3090da1e))
* **deps:** bump the npm group across 2 directories with 10 updates ([#337](https://github.com/piccolecose/gifbar/issues/337)) ([fe107fa](https://github.com/piccolecose/gifbar/commit/fe107fa73ba9ded48ccc85b7f166bd6f1bc27d3c))


### Documentation

* add AGENTS.md for coding agents ([#350](https://github.com/piccolecose/gifbar/issues/350)) ([4c76c4a](https://github.com/piccolecose/gifbar/commit/4c76c4a7da214a6d8a8b4664dac82bf929d16674))


### CI/CD

* **deps:** bump the actions group with 7 updates ([#342](https://github.com/piccolecose/gifbar/issues/342)) ([be10d78](https://github.com/piccolecose/gifbar/commit/be10d78baa21a8821260b139e2bcb98a34d5ac17))
* **e2e:** reinstall the pinned tauri-driver over the runner image's copy ([#351](https://github.com/piccolecose/gifbar/issues/351)) ([7804c51](https://github.com/piccolecose/gifbar/commit/7804c5138e7473030dfbbefe481c3440343184db))
* fix format gate, upgrade deps, add dependabot config, pin e2e security deps ([#330](https://github.com/piccolecose/gifbar/issues/330)) ([a6e41f7](https://github.com/piccolecose/gifbar/commit/a6e41f7b682f057112873a06193a25b49703a2c5))
* pin semantic PR action to a SHA and run on pull_request ([#346](https://github.com/piccolecose/gifbar/issues/346)) ([aebe2ed](https://github.com/piccolecose/gifbar/commit/aebe2ed84a2d79ee398406903148404577115ea5))


### Maintenance

* **deps:** upgrade JS and Rust dependencies ([#355](https://github.com/piccolecose/gifbar/issues/355)) ([aa69a1a](https://github.com/piccolecose/gifbar/commit/aa69a1ae04c94fee74c62d52005952f62c026a7d))

## [2.3.3](https://github.com/piccolecose/gifbar/compare/v2.3.2...v2.3.3) (2026-11-25)


### CI/CD

* add conventional commits check to trigger release please ([#326](https://github.com/piccolecose/gifbar/issues/326)) ([61be673](https://github.com/piccolecose/gifbar/commit/61be673a1f2a0de18a81bca380ab0e370cacffdf))
* lint, format check, coverage gate and Rust checks ([#322](https://github.com/piccolecose/gifbar/issues/322)) ([fedab2d](https://github.com/piccolecose/gifbar/commit/fedab2dc95a94e3c9ed23e7cac4e94685cb16033))


### Tests

* **e2e:** drive the built app with tauri-driver and WebdriverIO ([#323](https://github.com/piccolecose/gifbar/issues/323)) ([d714d57](https://github.com/piccolecose/gifbar/commit/d714d57c16f4caf4349348e5962936ea809a97b1))


### Code Style

* **e2e:** format stub-server.js so the oxfmt gate passes ([#325](https://github.com/piccolecose/gifbar/issues/325)) ([9196b38](https://github.com/piccolecose/gifbar/commit/9196b386b58d94839e9fe561b602b15c88745691))

## [2.3.2](https://github.com/piccolecose/gifbar/compare/v2.3.1...v2.3.2) (2026-11-23)


### Bug Fixes

* **tray:** add Open GifBar menu item so Linux can open the window ([#314](https://github.com/piccolecose/gifbar/issues/314)) ([4dd73e7](https://github.com/piccolecose/gifbar/commit/4dd73e7a5a15fdcf051538534239b7bf16c5b8dd)), closes [#313](https://github.com/piccolecose/gifbar/issues/313)

## [2.3.1](https://github.com/piccolecose/gifbar/compare/v2.3.0...v2.3.1) (2026-11-19)


### Bug Fixes

* **ci:** resume draft releases before opening the next release PR ([#312](https://github.com/piccolecose/gifbar/issues/312)) ([123bfc9](https://github.com/piccolecose/gifbar/commit/123bfc9170554ab4db0b5aa3ee1c372dcd9f70cd))

## [2.3.0](https://github.com/piccolecose/gifbar/compare/v2.2.0...v2.3.0) (2026-11-19)


### Features

* ship real installers, proxy the GIF APIs, copy the image itself ([#271](https://github.com/piccolecose/gifbar/issues/271)) ([6851cbe](https://github.com/piccolecose/gifbar/commit/6851cbe47e17dae27c62975692512c797507dd99))


### Bug Fixes

* **ci:** gate release-please on the preflight, not the other way round ([#277](https://github.com/piccolecose/gifbar/issues/277)) ([f91de33](https://github.com/piccolecose/gifbar/commit/f91de334b1591e065afb9681608ea9443991df45))
* correct the worker URL and make provider keys visible ([#280](https://github.com/piccolecose/gifbar/issues/280)) ([22d6d3b](https://github.com/piccolecose/gifbar/commit/22d6d3b647b565f48eb66ad4c09c171e64684853))
* **deps:** upgrade toolchain and patch vulnerable npm and Rust deps ([#308](https://github.com/piccolecose/gifbar/issues/308)) ([0227ad1](https://github.com/piccolecose/gifbar/commit/0227ad113aa3c88203a673604d68b4092542de6d))
* package.json & yarn.lock to reduce vulnerabilities ([1af9129](https://github.com/piccolecose/gifbar/commit/1af91299a06e38e2ee400c8d8898141d9a419056))
* **package:** update concurrently to version 4.1.0 ([3895e47](https://github.com/piccolecose/gifbar/commit/3895e47200e5f6489b236e2534decb437f24dac5))
* **package:** update concurrently to version 5.0.1 ([4314a01](https://github.com/piccolecose/gifbar/commit/4314a010c58947c2127b896f4d1025efc8fc76f1))
* **package:** update concurrently to version 5.0.2 ([a1d7c59](https://github.com/piccolecose/gifbar/commit/a1d7c5985359bf0e2f33dc2498b915de092411be))
* **package:** update concurrently to version 5.1.0 ([3be852a](https://github.com/piccolecose/gifbar/commit/3be852a21fc8de56f1fffe08ae59f93be944bbb4))
* **package:** update concurrently to version 5.2.0 ([8ad4e38](https://github.com/piccolecose/gifbar/commit/8ad4e3898108ce775a389ef611b5db3676f4b596))
* **package:** update dotenv to version 8.2.0 ([f233b82](https://github.com/piccolecose/gifbar/commit/f233b82d9e1f133726db595d7fce7edb3aaaf13c))
* **package:** update giphy-api to version 1.2.8 ([5a6323b](https://github.com/piccolecose/gifbar/commit/5a6323b7c7b5f1e83ffc4c7dc69724b27540fa23))
* **package:** update giphy-api to version 2.0.1 ([cc2a1e7](https://github.com/piccolecose/gifbar/commit/cc2a1e795ac968ba82e274d1896b65468f7501be))
* **package:** update menubar to version 7.1.0 ([e1611d6](https://github.com/piccolecose/gifbar/commit/e1611d68ac8cd03ef9729c375ea296d4a3ab347c))
* **package:** update menubar to version 8.0.0 ([9355a36](https://github.com/piccolecose/gifbar/commit/9355a361abd9071844c56be9410c573d3fb98fd0))
* **package:** update menubar to version 9.0.0 ([d3c8cb4](https://github.com/piccolecose/gifbar/commit/d3c8cb403db9d1c8a5cdb326a1914aaa0bde1716))
* **package:** update react to version 16.11.0 ([a0f83e9](https://github.com/piccolecose/gifbar/commit/a0f83e99ce94c39969dc33612d86a97e5afcf165))
* **package:** update react to version 16.12.0 ([d12f682](https://github.com/piccolecose/gifbar/commit/d12f682338af8abe5c5b619ff4e34c9e440630ac))
* **package:** update react to version 16.13.0 ([c4516a1](https://github.com/piccolecose/gifbar/commit/c4516a1f3074b95013b29e8a60801818933db25a))
* **package:** update react to version 16.13.1 ([7ce0b49](https://github.com/piccolecose/gifbar/commit/7ce0b499f163de816a4ea5873f12074d1dbd1f54))
* **package:** update react to version 16.7.0 ([de10f88](https://github.com/piccolecose/gifbar/commit/de10f88563740d299d39623286e9e33583505985))
* **package:** update react to version 16.8.2 ([69ea4e3](https://github.com/piccolecose/gifbar/commit/69ea4e371d5a24f0a23a44a1bf4b0c99f69c98c2))
* **package:** update react to version 16.8.3 ([a9b8082](https://github.com/piccolecose/gifbar/commit/a9b8082506d10ed2f53f2aecc4a029ba27ff0759))
* **package:** update react-copy-to-clipboard to version 5.0.2 ([e1e47e4](https://github.com/piccolecose/gifbar/commit/e1e47e4d219fa1ae923da7b60a9076d255376479))
* **package:** update react-dom to version 16.11.0 ([e0ace92](https://github.com/piccolecose/gifbar/commit/e0ace924d82117dddfd33cf75817df82fb2185bd))
* **package:** update react-dom to version 16.12.0 ([af9ce49](https://github.com/piccolecose/gifbar/commit/af9ce49b43666cf9dfb6c3d303b70e1b02529f0a))
* **package:** update react-dom to version 16.13.0 ([fe9c7c2](https://github.com/piccolecose/gifbar/commit/fe9c7c200e2d5e0a360e36d1fc6fb35fc1a9f02c))
* **package:** update react-dom to version 16.13.1 ([81e335c](https://github.com/piccolecose/gifbar/commit/81e335cd3e79075cf84928def94a9cd911ad13ae))
* **package:** update react-dom to version 16.7.0 ([64d7ca8](https://github.com/piccolecose/gifbar/commit/64d7ca8900ca5ffa702a2769f4fb3a5bd9e5f8d5))
* **package:** update react-dom to version 16.8.2 ([48cc17c](https://github.com/piccolecose/gifbar/commit/48cc17cab1c638e22fb9c882e7f19dd546ff66ba))
* **package:** update react-dom to version 16.8.3 ([98e2920](https://github.com/piccolecose/gifbar/commit/98e2920d76b1d69f4d6411377865819c2b8441fd))
* **security:** bump vite to clear the open high advisories ([#301](https://github.com/piccolecose/gifbar/issues/301)) ([7683501](https://github.com/piccolecose/gifbar/commit/76835015418c2449b0e4671f92cda16565eedc61))
* **security:** patch 11 packages against 18 vulnerabilities (8 via override) ([#268](https://github.com/piccolecose/gifbar/issues/268)) ([ca30ccf](https://github.com/piccolecose/gifbar/commit/ca30ccfbf1c6e0b7921492648e76261d41835e0b))
* **security:** patch 3 packages against 18 vulnerabilities (2 via override) ([#278](https://github.com/piccolecose/gifbar/issues/278)) ([2e9a228](https://github.com/piccolecose/gifbar/commit/2e9a2282fdd7fed99d5f9bd17a75bd1313ba33b9))
* **security:** patch devalue, nanoid, sharp, undici, hono and vitest ([#295](https://github.com/piccolecose/gifbar/issues/295)) ([1a029bc](https://github.com/piccolecose/gifbar/commit/1a029bc6fade65984af859c04a94a5745030c9ab))
* unblock Linux release downloads with supported macOS runner ([#309](https://github.com/piccolecose/gifbar/issues/309)) ([2eef523](https://github.com/piccolecose/gifbar/commit/2eef523ab8b854d31b01ed97031b209ec6fb02b1))
* update react files to use jsx extension ([1acd21e](https://github.com/piccolecose/gifbar/commit/1acd21ee13ef2d4fd01921ed159e18510de6fb7e))

## [2.2.0](https://github.com/piccolecose/gifbar/compare/v2.1.0...v2.2.0) (2026-11-19)


### Features

* ship real installers, proxy the GIF APIs, copy the image itself ([#271](https://github.com/piccolecose/gifbar/issues/271)) ([6851cbe](https://github.com/piccolecose/gifbar/commit/6851cbe47e17dae27c62975692512c797507dd99))


### Bug Fixes

* **ci:** gate release-please on the preflight, not the other way round ([#277](https://github.com/piccolecose/gifbar/issues/277)) ([f91de33](https://github.com/piccolecose/gifbar/commit/f91de334b1591e065afb9681608ea9443991df45))
* correct the worker URL and make provider keys visible ([#280](https://github.com/piccolecose/gifbar/issues/280)) ([22d6d3b](https://github.com/piccolecose/gifbar/commit/22d6d3b647b565f48eb66ad4c09c171e64684853))
* **deps:** upgrade toolchain and patch vulnerable npm and Rust deps ([#308](https://github.com/piccolecose/gifbar/issues/308)) ([0227ad1](https://github.com/piccolecose/gifbar/commit/0227ad113aa3c88203a673604d68b4092542de6d))
* package.json & yarn.lock to reduce vulnerabilities ([1af9129](https://github.com/piccolecose/gifbar/commit/1af91299a06e38e2ee400c8d8898141d9a419056))
* **package:** update concurrently to version 4.1.0 ([3895e47](https://github.com/piccolecose/gifbar/commit/3895e47200e5f6489b236e2534decb437f24dac5))
* **package:** update concurrently to version 5.0.1 ([4314a01](https://github.com/piccolecose/gifbar/commit/4314a010c58947c2127b896f4d1025efc8fc76f1))
* **package:** update concurrently to version 5.0.2 ([a1d7c59](https://github.com/piccolecose/gifbar/commit/a1d7c5985359bf0e2f33dc2498b915de092411be))
* **package:** update concurrently to version 5.1.0 ([3be852a](https://github.com/piccolecose/gifbar/commit/3be852a21fc8de56f1fffe08ae59f93be944bbb4))
* **package:** update concurrently to version 5.2.0 ([8ad4e38](https://github.com/piccolecose/gifbar/commit/8ad4e3898108ce775a389ef611b5db3676f4b596))
* **package:** update dotenv to version 8.2.0 ([f233b82](https://github.com/piccolecose/gifbar/commit/f233b82d9e1f133726db595d7fce7edb3aaaf13c))
* **package:** update giphy-api to version 1.2.8 ([5a6323b](https://github.com/piccolecose/gifbar/commit/5a6323b7c7b5f1e83ffc4c7dc69724b27540fa23))
* **package:** update giphy-api to version 2.0.1 ([cc2a1e7](https://github.com/piccolecose/gifbar/commit/cc2a1e795ac968ba82e274d1896b65468f7501be))
* **package:** update menubar to version 7.1.0 ([e1611d6](https://github.com/piccolecose/gifbar/commit/e1611d68ac8cd03ef9729c375ea296d4a3ab347c))
* **package:** update menubar to version 8.0.0 ([9355a36](https://github.com/piccolecose/gifbar/commit/9355a361abd9071844c56be9410c573d3fb98fd0))
* **package:** update menubar to version 9.0.0 ([d3c8cb4](https://github.com/piccolecose/gifbar/commit/d3c8cb403db9d1c8a5cdb326a1914aaa0bde1716))
* **package:** update react to version 16.11.0 ([a0f83e9](https://github.com/piccolecose/gifbar/commit/a0f83e99ce94c39969dc33612d86a97e5afcf165))
* **package:** update react to version 16.12.0 ([d12f682](https://github.com/piccolecose/gifbar/commit/d12f682338af8abe5c5b619ff4e34c9e440630ac))
* **package:** update react to version 16.13.0 ([c4516a1](https://github.com/piccolecose/gifbar/commit/c4516a1f3074b95013b29e8a60801818933db25a))
* **package:** update react to version 16.13.1 ([7ce0b49](https://github.com/piccolecose/gifbar/commit/7ce0b499f163de816a4ea5873f12074d1dbd1f54))
* **package:** update react to version 16.7.0 ([de10f88](https://github.com/piccolecose/gifbar/commit/de10f88563740d299d39623286e9e33583505985))
* **package:** update react to version 16.8.2 ([69ea4e3](https://github.com/piccolecose/gifbar/commit/69ea4e371d5a24f0a23a44a1bf4b0c99f69c98c2))
* **package:** update react to version 16.8.3 ([a9b8082](https://github.com/piccolecose/gifbar/commit/a9b8082506d10ed2f53f2aecc4a029ba27ff0759))
* **package:** update react-copy-to-clipboard to version 5.0.2 ([e1e47e4](https://github.com/piccolecose/gifbar/commit/e1e47e4d219fa1ae923da7b60a9076d255376479))
* **package:** update react-dom to version 16.11.0 ([e0ace92](https://github.com/piccolecose/gifbar/commit/e0ace924d82117dddfd33cf75817df82fb2185bd))
* **package:** update react-dom to version 16.12.0 ([af9ce49](https://github.com/piccolecose/gifbar/commit/af9ce49b43666cf9dfb6c3d303b70e1b02529f0a))
* **package:** update react-dom to version 16.13.0 ([fe9c7c2](https://github.com/piccolecose/gifbar/commit/fe9c7c200e2d5e0a360e36d1fc6fb35fc1a9f02c))
* **package:** update react-dom to version 16.13.1 ([81e335c](https://github.com/piccolecose/gifbar/commit/81e335cd3e79075cf84928def94a9cd911ad13ae))
* **package:** update react-dom to version 16.7.0 ([64d7ca8](https://github.com/piccolecose/gifbar/commit/64d7ca8900ca5ffa702a2769f4fb3a5bd9e5f8d5))
* **package:** update react-dom to version 16.8.2 ([48cc17c](https://github.com/piccolecose/gifbar/commit/48cc17cab1c638e22fb9c882e7f19dd546ff66ba))
* **package:** update react-dom to version 16.8.3 ([98e2920](https://github.com/piccolecose/gifbar/commit/98e2920d76b1d69f4d6411377865819c2b8441fd))
* **security:** bump vite to clear the open high advisories ([#301](https://github.com/piccolecose/gifbar/issues/301)) ([7683501](https://github.com/piccolecose/gifbar/commit/76835015418c2449b0e4671f92cda16565eedc61))
* **security:** patch 11 packages against 18 vulnerabilities (8 via override) ([#268](https://github.com/piccolecose/gifbar/issues/268)) ([ca30ccf](https://github.com/piccolecose/gifbar/commit/ca30ccfbf1c6e0b7921492648e76261d41835e0b))
* **security:** patch 3 packages against 18 vulnerabilities (2 via override) ([#278](https://github.com/piccolecose/gifbar/issues/278)) ([2e9a228](https://github.com/piccolecose/gifbar/commit/2e9a2282fdd7fed99d5f9bd17a75bd1313ba33b9))
* **security:** patch devalue, nanoid, sharp, undici, hono and vitest ([#295](https://github.com/piccolecose/gifbar/issues/295)) ([1a029bc](https://github.com/piccolecose/gifbar/commit/1a029bc6fade65984af859c04a94a5745030c9ab))
* unblock Linux release downloads with supported macOS runner ([#309](https://github.com/piccolecose/gifbar/issues/309)) ([2eef523](https://github.com/piccolecose/gifbar/commit/2eef523ab8b854d31b01ed97031b209ec6fb02b1))
* update react files to use jsx extension ([1acd21e](https://github.com/piccolecose/gifbar/commit/1acd21ee13ef2d4fd01921ed159e18510de6fb7e))

## [2.1.0](https://github.com/joshghent/gifbar/compare/v2.0.1...v2.1.0) (2026-10-20)


### Features

* ship real installers, proxy the GIF APIs, copy the image itself ([#271](https://github.com/joshghent/gifbar/issues/271)) ([6851cbe](https://github.com/joshghent/gifbar/commit/6851cbe47e17dae27c62975692512c797507dd99))


### Bug Fixes

* **ci:** gate release-please on the preflight, not the other way round ([#277](https://github.com/joshghent/gifbar/issues/277)) ([f91de33](https://github.com/joshghent/gifbar/commit/f91de334b1591e065afb9681608ea9443991df45))
* correct the worker URL and make provider keys visible ([#280](https://github.com/joshghent/gifbar/issues/280)) ([22d6d3b](https://github.com/joshghent/gifbar/commit/22d6d3b647b565f48eb66ad4c09c171e64684853))
* **security:** bump vite to clear the open high advisories ([#301](https://github.com/joshghent/gifbar/issues/301)) ([7683501](https://github.com/joshghent/gifbar/commit/76835015418c2449b0e4671f92cda16565eedc61))
* **security:** patch 11 packages against 18 vulnerabilities (8 via override) ([#268](https://github.com/joshghent/gifbar/issues/268)) ([ca30ccf](https://github.com/joshghent/gifbar/commit/ca30ccfbf1c6e0b7921492648e76261d41835e0b))
* **security:** patch 3 packages against 18 vulnerabilities (2 via override) ([#278](https://github.com/joshghent/gifbar/issues/278)) ([2e9a228](https://github.com/joshghent/gifbar/commit/2e9a2282fdd7fed99d5f9bd17a75bd1313ba33b9))
* **security:** patch devalue, nanoid, sharp, undici, hono and vitest ([#295](https://github.com/joshghent/gifbar/issues/295)) ([1a029bc](https://github.com/joshghent/gifbar/commit/1a029bc6fade65984af859c04a94a5745030c9ab))

## [2.0.1](https://github.com/joshghent/gifbar/compare/gifbar-v2.0.0...gifbar-v2.0.1) (2026-03-30)


### Bug Fixes

* package.json & yarn.lock to reduce vulnerabilities ([1af9129](https://github.com/joshghent/gifbar/commit/1af91299a06e38e2ee400c8d8898141d9a419056))
* **package:** update concurrently to version 4.1.0 ([3895e47](https://github.com/joshghent/gifbar/commit/3895e47200e5f6489b236e2534decb437f24dac5))
* **package:** update concurrently to version 5.0.1 ([4314a01](https://github.com/joshghent/gifbar/commit/4314a010c58947c2127b896f4d1025efc8fc76f1))
* **package:** update concurrently to version 5.0.2 ([a1d7c59](https://github.com/joshghent/gifbar/commit/a1d7c5985359bf0e2f33dc2498b915de092411be))
* **package:** update concurrently to version 5.1.0 ([3be852a](https://github.com/joshghent/gifbar/commit/3be852a21fc8de56f1fffe08ae59f93be944bbb4))
* **package:** update concurrently to version 5.2.0 ([8ad4e38](https://github.com/joshghent/gifbar/commit/8ad4e3898108ce775a389ef611b5db3676f4b596))
* **package:** update dotenv to version 8.2.0 ([f233b82](https://github.com/joshghent/gifbar/commit/f233b82d9e1f133726db595d7fce7edb3aaaf13c))
* **package:** update giphy-api to version 1.2.8 ([5a6323b](https://github.com/joshghent/gifbar/commit/5a6323b7c7b5f1e83ffc4c7dc69724b27540fa23))
* **package:** update giphy-api to version 2.0.1 ([cc2a1e7](https://github.com/joshghent/gifbar/commit/cc2a1e795ac968ba82e274d1896b65468f7501be))
* **package:** update menubar to version 7.1.0 ([e1611d6](https://github.com/joshghent/gifbar/commit/e1611d68ac8cd03ef9729c375ea296d4a3ab347c))
* **package:** update menubar to version 8.0.0 ([9355a36](https://github.com/joshghent/gifbar/commit/9355a361abd9071844c56be9410c573d3fb98fd0))
* **package:** update menubar to version 9.0.0 ([d3c8cb4](https://github.com/joshghent/gifbar/commit/d3c8cb403db9d1c8a5cdb326a1914aaa0bde1716))
* **package:** update react to version 16.11.0 ([a0f83e9](https://github.com/joshghent/gifbar/commit/a0f83e99ce94c39969dc33612d86a97e5afcf165))
* **package:** update react to version 16.12.0 ([d12f682](https://github.com/joshghent/gifbar/commit/d12f682338af8abe5c5b619ff4e34c9e440630ac))
* **package:** update react to version 16.13.0 ([c4516a1](https://github.com/joshghent/gifbar/commit/c4516a1f3074b95013b29e8a60801818933db25a))
* **package:** update react to version 16.13.1 ([7ce0b49](https://github.com/joshghent/gifbar/commit/7ce0b499f163de816a4ea5873f12074d1dbd1f54))
* **package:** update react to version 16.7.0 ([de10f88](https://github.com/joshghent/gifbar/commit/de10f88563740d299d39623286e9e33583505985))
* **package:** update react to version 16.8.2 ([69ea4e3](https://github.com/joshghent/gifbar/commit/69ea4e371d5a24f0a23a44a1bf4b0c99f69c98c2))
* **package:** update react to version 16.8.3 ([a9b8082](https://github.com/joshghent/gifbar/commit/a9b8082506d10ed2f53f2aecc4a029ba27ff0759))
* **package:** update react-copy-to-clipboard to version 5.0.2 ([e1e47e4](https://github.com/joshghent/gifbar/commit/e1e47e4d219fa1ae923da7b60a9076d255376479))
* **package:** update react-dom to version 16.11.0 ([e0ace92](https://github.com/joshghent/gifbar/commit/e0ace924d82117dddfd33cf75817df82fb2185bd))
* **package:** update react-dom to version 16.12.0 ([af9ce49](https://github.com/joshghent/gifbar/commit/af9ce49b43666cf9dfb6c3d303b70e1b02529f0a))
* **package:** update react-dom to version 16.13.0 ([fe9c7c2](https://github.com/joshghent/gifbar/commit/fe9c7c200e2d5e0a360e36d1fc6fb35fc1a9f02c))
* **package:** update react-dom to version 16.13.1 ([81e335c](https://github.com/joshghent/gifbar/commit/81e335cd3e79075cf84928def94a9cd911ad13ae))
* **package:** update react-dom to version 16.7.0 ([64d7ca8](https://github.com/joshghent/gifbar/commit/64d7ca8900ca5ffa702a2769f4fb3a5bd9e5f8d5))
* **package:** update react-dom to version 16.8.2 ([48cc17c](https://github.com/joshghent/gifbar/commit/48cc17cab1c638e22fb9c882e7f19dd546ff66ba))
* **package:** update react-dom to version 16.8.3 ([98e2920](https://github.com/joshghent/gifbar/commit/98e2920d76b1d69f4d6411377865819c2b8441fd))
* update react files to use jsx extension ([1acd21e](https://github.com/joshghent/gifbar/commit/1acd21ee13ef2d4fd01921ed159e18510de6fb7e))
