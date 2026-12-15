import { downloadResume, warmResume, resumeNotice, resumeUrl } from "./resume";
import { SystemDemo } from "./system";
import { predict } from "./intent";
import { Tour } from "./tour";
import { Extras, Missing } from "./extras";

import {
  Component,
  computed,
  HostListener,
  inject,
  signal,
  ElementRef,
  ViewChild,
  afterNextRender,
} from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import {
  provideRouter,
  RouterOutlet,
  RouterLink,
  Router,
  withInMemoryScrolling,
} from "@angular/router";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { links, skills, projects } from "./data";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function read(k: string) {
  try {
    return localStorage.getItem(k) || "";
  } catch {
    return "";
  }
}
function save(k: string, v: string) {
  try {
    localStorage.setItem(k, v);
  } catch {}
}
const light = signal(read("theme") === "light"),
  quick = signal(read("mode") === "recruiter");
const nav = ["Home", "About", "Skills", "Projects", "Achievements", "Contact"];
const profiles = Object.entries(links).filter(([name, v]) =>
  name === "Email"
    ? /^mailto:[^\s@]+@[^\s@]+$/.test(v)
    : /^https:\/\/[^\s]+$/.test(v),
);
function canShortcut(e: KeyboardEvent) {
  return (
    !e.repeat &&
    !e.metaKey &&
    !e.shiftKey &&
    !e.altKey &&
    !e.ctrlKey &&
    !document.querySelector("dialog[open]") &&
    !(
      e.target instanceof Element &&
      e.target.closest("input,select,textarea,[contenteditable]")
    )
  );
}
const current = signal("Home");
@Component({
  standalone: true,
  imports: [RouterLink, Tour, SystemDemo],
  templateUrl: "home.html",
})
class Home {
  @ViewChild(Tour) tour!: Tour;
  face = 0;
  faces = ["Human", "Developer", "Vision", "Core"];
  plane = signal(false);
  launchPlane() {
    this.plane.set(true);
    this.tone();
    setTimeout(() => this.plane.set(false), 3200);
  }
  station = signal(0);
  stops = [
    [
      "2022",
      "First steps",
      "I started my B.Sc. in Computer Science at S.T. Hindu College, Nagercoil.",
    ],
    [
      "2025",
      "From B.Sc. to MCA",
      "I completed my B.Sc. with a CGPA of 6.9/10 and began my MCA at the same college.",
    ],
    [
      "2026",
      "A deeper look at Java",
      "I earned 97% in NPTEL Programming in Java from IIT Kharagpur.",
    ],
    [
      "2027",
      "Looking ahead",
      "I expect to finish my MCA in 2027. I’m looking for a role where I can build and maintain Java applications.",
    ],
  ];
  locations = [
    [36, 70, "Laptop", "skills"],
    [7, 70, "Books", "education"],
    [6, 22, "Certificate", "achievements"],
    [33, 87, "Notebook", "journal"],
    [51, 84, "Phone", "contact"],
  ] as const;
  branches = [
    [
      "Core Java",
      "Applied",
      "Objects, collections and decimal arithmetic form the roots.",
    ],
    [
      "Spring Boot",
      "Applied",
      "Controllers and services connect requests to the database.",
    ],
    [
      "Full stack",
      "Applied",
      "Angular and TypeScript bring the Java API to the browser.",
    ],
    ["AI integration", "Exploring", "Try my local text classifier below."],
    [
      "Spring AI + LLMs",
      "Planned",
      "Call a model from Java and evaluate its answers.",
    ],
    [
      "RAG + vectors",
      "Planned",
      "Find relevant sources and ground an answer in their text.",
    ],
  ];
  bud = 3;
  towns = [
    [50, 45],
    [24, 31],
    [74, 30],
    [50, 78],
    [78, 60],
    [19, 60],
    [49, 14],
    [11, 44],
    [90, 44],
    [31, 80],
    [70, 80],
  ];
  city = 0;
  ride = false;
  manual = false;
  sound = false;
  ctx?: AudioContext;
  tone() {
    if (!this.sound || !window.AudioContext) return;
    const c = (this.ctx ??= new AudioContext());
    void c.resume();
    const a = c.createOscillator(),
      g = c.createGain();
    a.frequency.value = 524;
    g.gain.setValueAtTime(0.035, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.00001, c.currentTime + 0.25);
    a.connect(g).connect(c.destination);
    a.start();
    a.stop(c.currentTime + 0.26);
  }
  pick(i: number) {
    this.city = i;
    this.skill = this.skills[i];
    this.tone();
  }
  portrait(i: number) {
    this.face = i;
    this.tone();
  }
  @HostListener("document:keydown", ["$event"]) shortcut(e: KeyboardEvent) {
    if (!canShortcut(e)) return;
    const k = e.key.toLowerCase();
    if (k === "t") this.tour.open();
    if (k === "d") {
      this.toggleDev();
      if (this.dev())
        requestAnimationFrame(() =>
          document
            .getElementById("inspect")
            ?.scrollIntoView({ block: "start" }),
        );
    }
  }
  railway() {
    const el = this.root.querySelector("#education");
    if (!el || this.quality === "Static" || quick() || this.manual) return;
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    this.station.set(
      Math.max(
        0,
        Math.min(3, Math.floor((innerHeight * 0.8 - r.top) / (r.height * 0.2))),
      ),
    );
  }

  question = signal("What if I click twice?");
  topic = computed(() => predict(this.question()));
  experiments = [
    ["Spring AI", "Call a model from a Java service and handle timeouts."],
    [
      "LLM payment explanations",
      "Explain a recorded decision without changing it.",
    ],
    [
      "RAG document assistant",
      "Retrieve policy excerpts and cite their source.",
    ],
    ["Vector search", "Find related passages using embeddings."],
    [
      "AI evaluation",
      "Check accuracy, unsupported claims and fallback behaviour.",
    ],
  ];
  dev = signal(read("developer") === "on");
  toggleDev() {
    this.dev.update((x) => !x);
    save("developer", this.dev() ? "on" : "off");
  }
  paused = signal(false);
  observed?: IntersectionObserver;
  challenges = [
    "Duplicate payment",
    "Insufficient funds",
    "Concurrent transfers",
    "Cancel a hold",
    "Backend outage",
  ];
  paths = [1, 2, 3, 4, 7];
  samples = [
    [
      "TransferService.java",
      "Transaction existing = transactionRepository.findByIdempotencyKey(request.getIdempotencyKey()).orElse(null);",
    ],
    ["TransferController.java", '@RequestMapping("/api/transfers")'],
    [
      "TransactionRepository.java",
      "Optional<Transaction> findByIdempotencyKey(String idempotencyKey);",
    ],
    [
      "api.service.ts",
      "return this.http.post<TransferPreview>(`${this.url}/transfers/preview`, body);",
    ],
    [
      "LedgerService.java",
      "sender.setBalance(sender.getBalance().subtract(amount));\nreceiver.setBalance(receiver.getBalance().add(amount));",
    ],
  ];
  file = 0;
  objects = Extras.desk;
  copied = signal("");
  async copy() {
    try {
      await navigator.clipboard.writeText("sharsiv1410@gmail.com");
      this.copied.set("Email copied");
    } catch {
      this.copied.set("sharsiv1410@gmail.com");
    }
  }
  root = inject(ElementRef).nativeElement as HTMLElement;
  intro = signal(!reduced.matches && !quick() && !scrollY);
  sparks = Array.from({ length: 30 }, (_, i) => i);
  skip = () => this.intro.set(false);
  tilt(e: PointerEvent) {
    if (this.quality === "Static" || quick() || reduced.matches) return;
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.rotate =
      "0 1 0 " + ((e.clientX - r.left) / r.width - 0.5) * 14 + "deg";
  }
  resetTilt(e: PointerEvent) {
    (e.currentTarget as HTMLElement).style.rotate = "none";
  }
  cleanMotion?: () => void;
  skills = [
    ...skills,
    [
      "Spring Security",
      "SafeBank AI",
      "Authentication and access checks protect role-specific actions.",
    ],
    [
      "AI lab",
      "Learning in progress",
      "A local topic classifier powers Ask Siva. Spring AI and retrieval are planned.",
    ],
  ];
  skill = this.skills[0];

  profiles = profiles;
  quick = quick;
  light = light;
  examples: [string, string, number][] = [
    ["FraudCheckService.check()", "/engine", 0],
    ["TransferService.startTransfer()", "/engine", 3],
    ["findByIdempotencyKey()", "/engine", 1],
    ["Transaction → LedgerEntry", "/engine", 5],
    ["DEBIT + CREDIT", "/engine", 5],
    ["Admin review", "/demo", 0],
    ["Transfer history", "/demo", 0],
    ["POST /api/transfers", "/demo", 0],
    ["API playground", "/projects/safebank", 0],
    ["Authentication", "/projects/safebank", 0],
  ];
  reducedMotion = reduced.matches;
  quality = reduced.matches
    ? "Static"
    : read("quality") ||
      (reduced.matches ? "Static" : innerWidth < 760 ? "Eco" : "Balanced");
  @ViewChild("scene") scene!: ElementRef<HTMLElement>;
  stop?: () => void;
  version = 0;
  constructor() {
    afterNextRender(() => {
      this.listen();
      this.refresh();
      this.track();
      this.observed = new IntersectionObserver((entries) => {
        for (const e of entries)
          e.target.classList.toggle("inView", e.isIntersecting);
      });
      this.root
        .querySelectorAll(
          ".cosmos,.visual,.bankStage,living-system,.nightArt,.world,.rail,.grove,.sunrise,.awards",
        )
        .forEach((el) => this.observed!.observe(el));
      setTimeout(this.skip, 2100);
    });
  }
  private events = new AbortController();
  private scrollFrame = 0;
  private pointerFrame = 0;
  private motionVersion = 0;
  private motionEnabled = false;
  private listen() {
    const signal = this.events.signal;
    const queue = () => {
      if (!this.scrollFrame)
        this.scrollFrame = requestAnimationFrame(() => {
          this.scrollFrame = 0;
          this.track();
          this.railway();
        });
    };
    window.addEventListener("scroll", queue, { passive: true, signal });
    window.addEventListener("resize", queue, { passive: true, signal });
    const portrait = this.root.querySelector<HTMLElement>(".heroArt")!;
    let x = 0,
      y = 0;
    portrait.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse" || this.quality === "Static" || quick())
          return;
        x = e.clientX;
        y = e.clientY;
        if (this.pointerFrame) return;
        this.pointerFrame = requestAnimationFrame(() => {
          this.pointerFrame = 0;
          const bounds = portrait.getBoundingClientRect();
          const dx = x - bounds.left - bounds.width / 2,
            dy = y - bounds.top - bounds.height / 2;
          const lens = portrait.querySelector<HTMLElement>(".scanface");
          if (lens) {
            lens.style.transform = "translate3d(" + dx + "px," + dy + "px,0)";
            (lens.firstElementChild as HTMLElement).style.transform =
              "translate3d(" + -dx + "px," + -dy + "px,0)";
          }
          const spot = portrait.querySelector<HTMLElement>(".spotlight");
          if (spot)
            spot.style.transform = "translate3d(" + dx + "px," + dy + "px,0)";
        });
      },
      { signal, passive: true },
    );
  }
  old = "";
  ngDoCheck() {
    let key = light() + ":" + quick() + this.quality + (this.face === 3);
    if (this.scene && this.old !== key) this.refresh();
  }
  async refresh() {
    this.old = light() + ":" + quick() + this.quality + (this.face === 3);
    const v = ++this.version;
    const enabled = !(
      quick() ||
      this.quality === "Static" ||
      reduced.matches ||
      !this.scene
    );
    // Portrait changes must not rebuild the whole page's scroll triggers.
    if (enabled !== this.motionEnabled) {
      this.motionEnabled = enabled;
      const token = ++this.motionVersion;
      this.cleanMotion?.();
      this.cleanMotion = undefined;
      if (enabled)
        import("./motion")
          .then((m) => {
            if (token === this.motionVersion)
              this.cleanMotion = m.animate(this.root);
          })
          .catch(() => {});
    }
    this.stop?.();
    this.stop = undefined;
    if (!enabled || this.face !== 3) return;
    try {
      const { mount } = await import("./core");
      if (v === this.version)
        this.stop = mount(
          this.scene.nativeElement,
          light(),
          this.quality,
          this.intro,
          this.skip,
        );
    } catch {
      this.quality = "Static";
    }
  }
  change(value: string) {
    this.quality = value;
    save("quality", value);
  }
  track() {
    current.set(
      nav
        .filter(
          (n) =>
            (document.getElementById(n.toLowerCase())?.getBoundingClientRect()
              .top ?? 999) <
            innerHeight * 0.46,
        )
        .pop() || "Home",
    );
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3)
      current.set("Contact");
  }
  ngOnDestroy() {
    this.events.abort();
    this.motionVersion++;
    cancelAnimationFrame(this.scrollFrame);
    cancelAnimationFrame(this.pointerFrame);
    void this.ctx?.close();
    this.observed?.disconnect();
    this.version++;
    this.cleanMotion?.();
    this.cleanMotion = undefined;
    this.stop?.();
  }
}
@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterLink, RouterOutlet, ReactiveFormsModule, Extras],
  templateUrl: "shell.html",
  host: { "[class.light]": "light()", "[class.quick]": "quick()" },
})
class App {
  private hover = new AbortController();
  constructor() {
    document.addEventListener("pointerover", (e) => this.prime(e), {
      passive: true,
      signal: this.hover.signal,
    });
  }
  ngOnDestroy() {
    this.hover.abort();
  }
  notice = resumeNotice;
  pdf = resumeUrl;
  @HostListener("document:click", ["$event"]) handlePdf(e: MouseEvent) {
    if (
      e.target instanceof Element &&
      e.target.closest('a[download][href="/Siva-Prasad.pdf"]')
    ) {
      e.preventDefault();
      this.menu = false;
      void downloadResume();
    }
  }
  @HostListener("document:focusin", ["$event"])
  prime(e: Event) {
    if (
      e.target instanceof Element &&
      e.target.closest('a[href="/Siva-Prasad.pdf"]')
    )
      void warmResume();
  }

  router = inject(Router);
  nav = nav;
  light = light;
  quick = quick;
  current = current;
  clicks = 0;
  celebrate = signal(false);
  tap() {
    if (++this.clicks === 5) {
      this.clicks = 0;
      this.celebrate.set(true);
      setTimeout(() => this.celebrate.set(false), 3100);
    }
  }
  menu = false;
  terminal = false;
  input = new FormControl("", { nonNullable: true });
  index = 0;
  output = "Type help for commands.";
  @ViewChild("box") box!: ElementRef<HTMLDialogElement>;
  theme() {
    light.update((x) => !x);
    save("theme", light() ? "light" : "dark");
  }
  mode() {
    quick.update((x) => !x);
    save("mode", quick() ? "recruiter" : "experience");
    this.menu = false;
  }
  get items() {
    return [
      ...nav,
      "Engineering",
      "Education",
      "SafeBank case study",
      "Resume",
      "Transaction time machine",
      "Switch theme",
      "Toggle mode",
      "Developer console",
      ...profiles.map((x) => x[0]),
    ].filter((n) => n.toLowerCase().includes(this.input.value.toLowerCase()));
  }
  @HostListener("document:keydown", ["$event"]) key(e: KeyboardEvent) {
    if (canShortcut(e) && e.key.toLowerCase() === "n") this.theme();
    if (e.key === "Escape") this.menu = false;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      this.show();
    }
  }
  show(consoleMode = false) {
    this.menu = false;
    this.terminal = consoleMode;
    this.input.setValue("");
    this.index = 0;
    this.box.nativeElement.showModal();
    this.box.nativeElement.querySelector("input")?.focus();
  }
  move(e: Event, d: number) {
    e.preventDefault();
    let n = this.items.length;
    if (n) {
      this.index = (this.index + d + n) % n;
      requestAnimationFrame(() =>
        this.box.nativeElement
          .querySelector(".active")
          ?.scrollIntoView({ block: "nearest" }),
      );
    }
  }
  run(item?: string) {
    if (this.terminal) {
      const cmd = this.input.value.trim().toLowerCase();
      this.input.reset();
      const replies: Record<string, string> = {
        whoami: "Sivaprasad R · Java Full-Stack Developer · Nagercoil",
        journey:
          "2022 B.Sc. → 2025 MCA → 2026 NPTEL Java Elite → 2027 expected graduation",
        help: "whoami journey about skills projects github resume contact theme clear",
        clear: "",
        github: links["GitHub"] || "Profile unavailable",
        about: "Siva Prasad · Final-year MCA · Tamil Nadu, India",
        skills: skills.map((s) => s[0]).join(" · "),
        projects: projects.map((p) => p.name + " / " + p.status).join("\n"),
        contact:
          links["Email"] ||
          "Open to internships and entry-level roles in India.",
      };
      if (cmd === "theme") {
        this.theme();
        this.output = "Theme changed.";
        return;
      }
      if (cmd !== "resume") {
        this.output = Object.hasOwn(replies, cmd)
          ? replies[cmd]
          : "Unknown command. Try help.";
        return;
      }
      item = "Resume";
    }
    if (!item) return;
    this.box.nativeElement.close();
    if (item === "SafeBank case study")
      this.router.navigateByUrl("/projects/safebank");
    else if (item === "Engineering")
      this.router.navigateByUrl("/projects/safebank#engineering");
    else if ([...nav, "Education"].includes(item))
      this.router.navigate(["/"], { fragment: item.toLowerCase() });
    else if (item === "Transaction time machine")
      this.router.navigateByUrl("/engine");
    else if (item === "Switch theme") this.theme();
    else if (item === "Toggle mode") this.mode();
    else if (item === "Developer console") this.show(true);
    else if (item === "Resume") void downloadResume();
    else location.href = links[item];
  }
}
bootstrapApplication(App, {
  providers: [
    provideRouter(
      [
        {
          path: "",
          component: Home,
          title: "Siva Prasad | Java Full-Stack Developer",
        },
        ...projects.map((p) => ({
          path: "projects/" + p.slug,
          data: { slug: p.slug },
          title: p.name + " | Siva Prasad",
          loadComponent: () => import("./case").then((m) => m.CasePage),
        })),
        {
          path: "engine",
          title: "Transaction Time Machine | SafeBank",
          loadComponent: () => import("./engine").then((m) => m.Engine),
        },
        {
          path: "demo",
          title: "SafeBank AI · Interactive demo",
          loadComponent: () => import("./demo").then((m) => m.Demo),
        },
        {
          path: "**",
          component: Missing,
          title: "Page not found | Siva Prasad",
        },
      ],
      withInMemoryScrolling({
        anchorScrolling: "enabled",
        scrollPositionRestoration: "enabled",
      }),
    ),
  ],
});
