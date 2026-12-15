import { Companion } from "./companion";
import { predict, model, localChoice } from "./intent";
import { Component, inject, signal } from "@angular/core";
import { RouterLink, Router } from "@angular/router";
@Component({
  selector: "portfolio-extras",
  imports: [RouterLink, Companion],
  templateUrl: "extras.html",
})
export class Extras {
  router = inject(Router);
  reveal(box: HTMLElement) {
    requestAnimationFrame(() => {
      box.scrollTop = box.scrollHeight;
    });
  }
  static desk = [
    ["screen", "Projects", "projects"],
    ["keys", "Skills", "skills"],
    ["badge", "About", "about"],
    ["cup", "Certificate", "achievements"],
    ["paper", "Résumé", "resume"],
    ["phone", "Contact", "contact"],
    ["rack", "Backend", "trace"],
  ];
  topics: [string, RegExp, string, string][] = [
    [
      "Why hire Siva?",
      /why.*(hire|siva)|strength|stand out/i,
      "Siva built an Angular and Spring Boot banking app, can explain how retries affect a ledger, and earned 97% in NPTEL Java. He is looking for his first developer role.",
      "projects",
    ],
    [
      "SafeBank architecture",
      /architect|system design|how.*bank.*work/i,
      "Angular calls Spring Boot controllers. TransferService checks the request key and risk rules. LedgerService updates balances and records both entries in MySQL.",
      "architecture",
    ],
    [
      "Learning now",
      /learn|roadmap|next goal|padikura/i,
      "Siva is exploring AI integration with local question matching. Spring AI, language models and retrieval are planned steps.",
      "intelligence",
    ],
    [
      "Java implementation",
      /java.*(code|implement)|show.*java/i,
      "TransferService looks up the request key using Spring Data JPA. Inspect the replay to follow the Java flow.",
      "duplicate",
    ],
    [
      "Duplicate payments",
      /duplicat|idempoten|retry|twice|double.click|rendu vaati/i,
      "SafeBank checks the idempotency key before starting a transfer. After a successful payment, a retry with the same key returns the existing result.",
      "duplicate",
    ],
    [
      "Ledger",
      /ledger|reconcil|mismatch|debit|credit/i,
      "SafeBank writes a debit and a matching credit. Reconciliation checks whether credits minus debits match each stored balance.",
      "ledger",
    ],
    [
      "Résumé",
      /\b(resume|cv|download|biodata)\b|ரெஸ்யூம்/i,
      "Open Siva’s résumé or save the PDF to your device.",
      "resume",
    ],
    [
      "Certificate",
      /nptel|certif|score|elite|சான்றிதழ்/i,
      "Siva earned Elite status with 97% in NPTEL Programming in Java, IIT Kharagpur, Jan–Apr 2026.",
      "achievements",
    ],
    [
      "Authentication",
      /otp|auth|secure|security|jwt|bcrypt|password/i,
      "SafeBank uses JWT authentication, BCrypt password hashing and role checks. A transfer can require a separate one-time password.",
      "projects",
    ],
    [
      "AI & fraud",
      /\bai\b|fraud|machine learning|risk|artificial intelligence/i,
      "SafeBank evaluates five Java fraud rules, including device and transaction patterns. Its risk decisions are rule-based. Siva is exploring AI integration. Ask Siva uses a separate local topic classifier.",
      "projects",
    ],
    [
      "GitHub",
      /github|repository|source code|repo\b/i,
      "Browse Siva’s GitHub profile. Public availability of the banking repository is unconfirmed.",
      "github",
    ],
    [
      "LinkedIn",
      /linkedin|linked in/i,
      "View Siva’s LinkedIn profile.",
      "linkedin",
    ],
    [
      "Contact",
      /contact|mail|reach|phone|தொடர்பு/i,
      "Email Siva at sharsiv1410@gmail.com.",
      "contact",
    ],
    [
      "Education",
      /college|education|degree|study|mca|bsc|graduat|padich|padik|படிப்ப/i,
      "Siva completed B.Sc. Computer Science in 2025 and is pursuing an MCA at S.T. Hindu College, Nagercoil, expected in 2027.",
      "education",
    ],
    [
      "Availability",
      /intern|\bjob|hire|hiring|avail|opening|opportunit|vela(i)?\b|வேலை/i,
      "Siva is open to paid internships and entry-level software development roles. Email sharsiv1410@gmail.com.",
      "contact",
    ],
    [
      "Tech stack",
      /skill|stack|techn|framework|java|spring|angular|mysql|tools|திறன்/i,
      "Java, Spring Boot, Spring Data JPA, Hibernate, MySQL, Angular and TypeScript. Siva used this stack in SafeBank.",
      "skills",
    ],
    [
      "SafeBank",
      /safe|bank|project|transfer|demo|portfolio|built|created|work(ed|ing)?\s+on|ப்ராஜெக்ட்/i,
      "Siva built SafeBank with transfer review, OTP and a ledger. Five Java rules help flag transfers for review. Try the SafeBank demo with fictional funds.",
      "demo",
    ],
    [
      "About Siva",
      /who|about|introduc|yourself|siva|experience|background|location|based|where|yaar|pathi|பற்றி|யார்|\b(hi|hello|hey)\b/i,
      "Sivaprasad R is a final-year MCA student in Nagercoil, Tamil Nadu. He builds Java full-stack applications and is looking for his first developer role.",
      "about",
    ],
  ];
  answer = "Ask in English or Tanglish, or choose a topic.";
  destination = "";
  question = "";
  local = signal(false);
  useModel = false;
  busy = signal(false);
  method = signal("Local topic matching");
  revision = 0;
  constructor() {
    model
      ?.availability()
      .then((v) => this.local.set(v === "available"))
      .catch(() => {});
  }
  typing = signal(false);
  keyTimer = 0;
  pulse() {
    this.typing.set(true);
    clearTimeout(this.keyTimer);
    this.keyTimer = window.setTimeout(() => this.typing.set(false), 560);
  }
  async ask(q: string) {
    this.pulse();
    const rev = ++this.revision;
    this.busy.set(false);
    const term = q
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ");
    this.question = q.trim();
    const label = predict(term);
    let match = this.topics.find((t) => t[0] === label);
    const explicit = this.topics.find(
      (t) => t[0].toLowerCase() === term.toLowerCase(),
    );
    const specific = this.topics.slice(0, 4).find((t) => t[1].test(term));
    const fallback = this.topics.find((t) => t[1].test(term));
    this.method.set(match ? "Local classifier" : "Local FAQ");
    if (
      explicit ||
      /duplicat|idempoten|retry|twice|ledger|reconcil|resume|cv\b|nptel|fraud|\bai\b|authentication|projects?\b/i.test(
        term,
      )
    ) {
      match = explicit || fallback || match;
      this.method.set("Portfolio facts");
    }
    if (this.useModel && term && !explicit && this.local()) {
      this.busy.set(true);
      try {
        const index = await Promise.race([
          localChoice(
            term,
            this.topics.map((t) => [t[0], t[2]]),
          ),
          new Promise<number>((resolve) => setTimeout(() => resolve(-1), 7000)),
        ]);
        if (rev !== this.revision) return;
        if (this.topics[index]) {
          match = this.topics[index];
          this.method.set("On-device model · portfolio facts");
        }
      } catch {
      } finally {
        if (rev === this.revision) this.busy.set(false);
      }
    }
    if (rev !== this.revision) return;
    match = explicit || specific || match || fallback;
    this.answer =
      match?.[2] ??
      (term
        ? "I don’t have that detail. Try an option above or contact Siva directly."
        : "Type a question or choose a topic above.");
    this.destination = match?.[3] ?? (term ? "contact" : "");
    if (
      match &&
      [
        "skills",
        "intelligence",
        "about",
        "education",
        "projects",
        "contact",
        "achievements",
      ].includes(this.destination)
    ) {
      const id = this.destination;
      void this.router
        .navigate(["/"], {
          fragment: this.destination,
          replaceUrl: true,
        })
        .then(() => {
          if (
            !matchMedia("(prefers-reduced-motion: reduce)").matches &&
            !document.querySelector(".still")
          )
            document
              .getElementById(id)
              ?.animate(
                [
                  { boxShadow: "inset 0 0 0 2px #bb79ff" },
                  { boxShadow: "none" },
                ],
                1800,
              );
        });
    }
  }
}
@Component({
  imports: [RouterLink],
  template:
    '<section><small>404 / Outside the interface</small><h2>This page is missing<span>.</span></h2><a routerLink="/" class="accent">Return to Siva’s portfolio →</a></section>',
})
export class Missing {}
