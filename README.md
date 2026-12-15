# Siva Prasad — The World Behind the Code V7.1

Angular portfolio featuring the SafeBank case study. The portrait, contact details, résumé and certificate belong to Siva Prasad.

## Run
Use Node 24. Run `npm ci` and `npm run build` before starting `node serve.mjs`. Open http://127.0.0.1:4237 to preview the production build. Stop with Ctrl+C.

For development run `npm ci` and `npm start`. Angular serves at http://localhost:4200. Run `npm run lint`, `npm run build`, then `npm test` with port 4237 free. Browser automation uses bundled Linux Chromium on Linux x64. Run `PORT=4250 node check.mjs` on Linux for additional SafeBank and certificate checks. GitHub Actions configuration is included.

## Maintenance
- src/data.ts contains profile links, skills, the six banking modules and the SafeBank case. src/home.html includes the education timeline and certificate. src/main.ts handles navigation, preferences and dialog commands. Use Ctrl or Cmd + K to search.
- src/lab.ts and lab.html implement the vault and illustrative transfer responses. The fixed sample balance resets on every request. No money moves. The contact section links to GitHub.
- src/case.ts renders the architecture player. The SafeBank transfer routes were checked against TransferController in the supplied archive. 
- src/core.ts builds the Three.js processor. src/motion.ts manages GSAP ScrollTrigger effects. src/style.css implements the CSS 3D vault, theme tokens and responsive layouts. Reduced motion and recruiter mode avoid the decorative WebGL scene.
- Replace public/Siva-Prasad.pdf, public/Java-Elite.pdf, public/elite.jpg and public/siva.jpeg only with approved personal files. Update the verification URL if replacing the certificate. The profile name treatment is decorative text.
- Rebuild after editing. For existing static hosting copy dist/browser and add index.html copies at engine, demo and projects/safebank if SPA rewrites are unavailable. For Vercel the included vercel.json supplies rewrites and security headers.

## Assets and tests
SP logo, processor, vault and visual treatments are original project work. Posters were captured from WebGL. The social preview uses the hero. Space Grotesk is distributed with public/font-license.txt. See dist/3rdpartylicenses.txt and package lock for dependency notices and versions. Personal content remains the owner's. Previews show the portfolio, not a running banking service.

Run PORT=4250 node single.mjs to verify the single project, skill selection, video playback and retired routes.

## V3
The desk is a CSS perspective scene with linked objects. The hero is procedural Three.js. GSAP ties selected chapter reveals to scrolling. See V4 for the current Ask Siva implementation. Change its responses there. The interview link opens a draft and does not access any calendar. Update the private-site QR if the audience or host changes.

The SafeBank student project frontend was built separately from the supplied Angular archive. public/bank.jpg, account.jpg and walkthrough.mp4 show that actual frontend without a live backend. The new /demo route uses local fictional state and the code 246810. No real authentication, banking or payment requests are made. The request explorer and PDF illustrate the flow, not a security certification. The banking repository itself is excluded. The case PDF can be rebuilt with node pdf.mjs on Linux. Run PORT=4270 node v3test.mjs to exercise the workspace, local assistant and demo after building. Check mobile on hardware before a public launch.

## V3.1 download and FAQ fixes
Use PORT=4288 node fixes.mjs after npm run build on Linux to check phone and desktop questions and byte comparison with the ordinary PDF route blocked. The new prepare.mjs regenerates a lazy fallback from public/Siva-Prasad.pdf before build or start. If removing or replacing a CV, regenerate the module and rebuild before distributing files. Both representations contain personal data. The FAQ uses local matching only. Initial application JS and CSS transfer estimate for V3.1 is 91.77 kB.

## V4 / Transaction time machine
Open /engine or choose Transaction time machine on the home page. The scenario query parameter selects a zero-based example. The engine uses deterministic local frames in src/replay.ts. Inspect a layer to pause the replay and examine its role. Rewind changes the demonstration only. The original seven examples show a normal transfer, a retry, insufficient funds, concurrent payments, a cancelled cooling period, a deliberately introduced ledger discrepancy and a hypothetical explanation-service outage. The proposed AI layer has no authority over transfers. No database or Spring process is running behind this visualizer.

Ask Siva uses a small multinomial Naive Bayes classifier trained from curated vocabulary in src/intent.ts, explicit topic rules and a fallback FAQ. It selects from portfolio facts. When an on-device LanguageModel is already available, the visitor can opt in to use it as a selector. Only numeric indexes for known facts are accepted. No model download is requested, no hosted model credentials are present, and no visitor questions are used to train the classifier. The optional browser model was not available for live testing. Spring AI and embeddings are future goals.

The hero graph uses one point cloud and one line mesh in the existing renderer. Reduced-motion viewers get a static image. The replay route is lazy loaded. Test using Node 24 on Linux with PORT=4300 node v4test.mjs after building. This checks snapshots, balance conservation, local classifier examples, route links, layer inspection and playback controls. Run PORT=4301 node fixes.mjs for résumé and assistant checks.

## V5 / Guided portfolio
Use Explore in 60 seconds for the five-chapter recruiter tour. The player uses a local clock and pauses when the tab is hidden. Play the shorter 15-second payment animation by selecting the SafeBank card. The separate MP4 shows the original frontend. The simulation uses fictional funds. Scenario 7 is a backend failure before posting.

Developer mode reveals Java and TypeScript excerpts alongside a simplified request and response. Both mode preferences and theme stay in the browser. The orbit stops for pointer and keyboard interaction. Small phones and reduced-motion viewers see stationary options. Ask Siva navigates to matching homepage sections and offers explicit links for external sites, downloads and demos.

After building, run PORT=4350 node film.mjs for playback controls, developer mode and outage simulation, PORT=4356 node clock.mjs for a complete timed tour, and PORT=4381 node orbit.mjs for skill selection across eight viewport sizes.

## V6 / The Living Backend
Open #system or use Enter the system. The four views share a local Angular component in src/system.ts. The new-device exercise isolates NewDeviceRule and its strict greater-than threshold in BankRules. Amounts are whole rupees for this exercise. Other fraud checks and authentication are outside this preview. The architecture builder is an illustrated request path. The optional explanation layer is planned. The #intelligence experiment runs the local topic classifier from src/intent.ts.

After building, run PORT=4376 node living.mjs for interaction and viewport checks. PORT=4377 node visual6.mjs checks the WebGL view and switching between simulation tabs. Both use bundled Linux Chromium.

## V7 / Sunset to sunrise
Use the portrait selector to switch between three generated portraits based on Siva’s photo and the original Three.js processor. Double-click to show Vision. The Core renderer loads on demand. In Compact mode the portrait is hidden. Choose Static to limit animation, or use your device’s reduced motion setting. Sound starts off. When enabled, it plays short notes on selected interactions.

Use D for Developer mode on the home page, T for the tour, N for the theme, and Ctrl/Cmd + K for commands. Open the developer console and try whoami or journey. Tap the SP home logo five times to find a surprise.

The room and sunrise use AI-generated illustrations as fixed backgrounds with independently animated overlays. The city, rail and tree are original SVG illustrations. The city is an isometric diagram. It uses a separate touch selection menu on smaller screens. Select a station to pause automatic travel. The last graduation stop is an expectation. The AI tree distinguishes current work and planned skills.

Run PORT=4390 node night.mjs for portrait, navigation, city, train, gallery, keyboard and viewport tests. Run PORT=4392 node scenes.mjs for visual captures. Use `python3 landscapes.py` to regenerate the SVG drawings if needed. The V6 SafeBank project section is unchanged.

## V7.1 performance maintenance
The portfolio keeps the V7 content and controls. Portrait and scroll events now batch updates per animation frame. The Core poster loads when selected. Portrait switches no longer reset scroll animations. Offscreen effects pause and the avatar uses separate layers.
Run PORT=4411 node perf.mjs for a synthetic, software-rendered Chromium comparison. It samples 60 frames per case and prints layout counts and timings. Results vary by machine. Run PORT=4492 node modes.mjs for interactive checks.
