import { Component, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
@Component({
  selector: "living-system",
  imports: [RouterLink],
  templateUrl: "system.html",
  styleUrl: "system.css",
})
export class SystemDemo {
  tabs = [
    "₹1 difference",
    "Build my system",
    "Debug with Siva",
    "Design decisions",
  ];
  tab = signal(0);
  amount = 10000;
  fresh = true;
  get otp() {
    return this.fresh && this.amount > 10000;
  }
  money(n: number) {
    return "₹" + n.toLocaleString("en-IN");
  }
  names = [
    ["Angular", "Render the transfer form", "#ff4264"],
    ["TypeScript", "Prepare a typed request", "#6fa8ff"],
    ["REST API", "POST /api/transfers", "#55dfff"],
    ["Spring Security", "Check identity and permissions", "#52efaa"],
    ["Spring Boot", "Route to TransferController", "#87da61"],
    ["Java", "Evaluate five fraud rules", "#ff704b"],
    ["Hibernate", "Map ledger entries to rows", "#facc79"],
    ["MySQL", "Commit both ledger entries", "#55dfff"],
    ["AI preview", "Explain the recorded result only", "#a88aff"],
  ];
  enabled = new Set<number>();
  cursor = signal(-1);
  focus = 0;
  timer = 0;
  get ready() {
    return this.names.slice(0, 8).every((_, i) => this.enabled.has(i));
  }
  get count() {
    return this.enabled.size - Number(this.enabled.has(8));
  }
  open(i: number) {
    this.select(i);
    requestAnimationFrame(() =>
      document.getElementById("system")?.scrollIntoView({ block: "start" }),
    );
  }
  select(i: number) {
    this.stop();
    this.tab.set(i);
  }
  stop() {
    clearInterval(this.timer);
    this.cursor.set(-1);
  }
  flip(i: number) {
    this.stop();
    this.focus = i;
    if (this.enabled.has(i)) this.enabled.delete(i);
    else this.enabled.add(i);
  }
  fill() {
    this.stop();
    if (this.ready) this.enabled.clear();
    else for (let i = 0; i < 8; i++) this.enabled.add(i);
    this.focus = 0;
  }
  run() {
    if (!this.ready) return;
    this.stop();
    this.cursor.set(0);
    if (innerWidth <= 850)
      document
        .querySelector("#system .tower")
        ?.scrollIntoView({ block: "center" });
    this.timer = window.setInterval(() => {
      const next = this.cursor() + 1;
      this.cursor.set(next);
      if (next === this.enabled.size) clearInterval(this.timer);
    }, 950);
  }
  ngOnDestroy() {
    this.stop();
  }
  choices = [
    [
      "Send a new payment",
      "Two debits are possible",
      "A fresh key can start another ₹2,500 transfer. If both succeed, the balance drops to ₹5,000.",
      "₹5,000",
      "Possible duplicate",
    ],
    [
      "Check the original transfer",
      "One receipt, one debit",
      "Check history first. If a retry is needed, reuse the original key. SafeBank checks ownership and returns the stored result for this completed transfer.",
      "₹7,500",
      "Receipt found",
    ],
    [
      "Issue a refund",
      "An unverified reversal",
      "A missing receipt tells us nothing about the ledger. A refund could reverse a valid payment. Check the recorded status first.",
      "₹7,500",
      "Refund proposed",
    ],
  ];
  answer = -1;
  decisions = [
    [
      "Why Spring Boot?",
      "TransferController handles HTTP. TransferService runs the business checks. This keeps payment decisions separate from the way a client sends data.",
      "TransferController.java",
    ],
    [
      "Why MySQL?",
      "A transfer changes two related balances and creates ledger entries. A relational transaction lets those writes commit together. The cost is managing locks when transfers compete.",
      "LedgerService.transfer()",
    ],
    [
      "What if the same request arrives twice?",
      "I check the idempotency key and ownership before processing a retry. A completed request can return its existing result. Concurrent first requests also need database-level protection.",
      "TransactionRepository.findByIdempotencyKey()",
    ],
    [
      "Why separate controllers and services?",
      "The controller reads the authenticated user and request. A service can handle the same rules across entry points and be tested without a browser.",
      "TransferService.startTransfer()",
    ],
    [
      "Why BigDecimal for money?",
      "Base-ten values keep amounts exact when parsed as decimals. I use compareTo for numeric limits so different decimal scales can still represent the same amount.",
      "NewDeviceRule.check()",
    ],
    [
      "What if a transfer fails?",
      "LedgerService transfers funds in a transaction. It locks the lower account ID first to reduce deadlock risk. A network failure after commit needs reconciliation, not another debit.",
      "LedgerService.java · @Transactional",
    ],
    [
      "Why explicit fraud rules?",
      "Each rule evaluates a shared context. The service collects reasons and keeps the strongest decision. The thresholds are easy to inspect, but need ongoing evaluation.",
      "FraudCheckService.check()",
    ],
    [
      "Where could AI help?",
      "A future assistant could explain a recorded outcome using approved documentation. It must never authorize transfers. If the assistant fails, the stored status stays visible.",
      "Proposed extension",
    ],
  ];
}
