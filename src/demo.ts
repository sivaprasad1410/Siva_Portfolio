import { Component, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
const flow = [
  [
    "Angular",
    "Collect a beneficiary and amount. Preview the payment before submitting.",
    "POST /api/transfers/preview",
  ],
  [
    "REST API",
    "Submit a transfer request. A retry with the same idempotency key can return the original transfer.",
    "POST /api/transfers",
  ],
  [
    "Spring Security",
    "Authenticate the caller. The controller receives the signed-in user.",
    "Principal → User",
  ],
  [
    "Controller",
    "Delegate the transfer to the service with the current device identifier.",
    "transferService.startTransfer(user, request, deviceId)",
  ],
  [
    "Service",
    "Check the transfer and choose the appropriate risk outcome. OTP and review are separate branches.",
    "fraudCheckService.check(sender, receiver, amount, deviceId)",
  ],
  [
    "JPA repository",
    "Persist the transaction and its state. A pending payment is not a settled debit.",
    "transactionRepository.save(tx)",
  ],
  [
    "MySQL",
    "Keep account and ledger records consistent. The illustration shows the logical outcome.",
    "Transfer → ledger entries",
  ],
  [
    "JSON response",
    "Show the transaction status to the customer. Verify a challenged payment through its own endpoint.",
    "POST /api/transfers/{id}/verify-otp",
  ],
];
@Component({ imports: [RouterLink], templateUrl: "demo.html" })
export class Demo {
  logged = false;
  balance = 5000;
  amount = 750;
  recipient = "Meera";
  stage = "form";
  message = "";
  history: { name: string; amount: number; status: string }[] = [];
  flow = flow;
  at = signal(0);
  timer = 0;
  start(n: number, name: string, scenario: string) {
    if (this.stage !== "form") return;
    if (!Number.isSafeInteger(n) || n <= 0 || n > this.balance) {
      this.message =
        "Enter a whole rupee amount within your available balance.";
      return;
    }
    this.amount = n;
    this.recipient = name;
    this.message = "";
    this.stage = scenario;
    this.play();
    if (scenario === "review")
      this.message =
        "Suspicious activity flagged in this scenario. No debit yet.";
  }
  verify(code: string) {
    if (this.stage !== "otp") return;
    if (code !== "246810") {
      this.message = "Use the sample code 246810.";
      return;
    }
    this.finish(true);
  }
  finish(approved: boolean) {
    if (this.stage === "form") return;
    if (approved) this.balance -= this.amount;
    const status = approved ? "Completed" : "Declined";
    this.history.unshift({ name: this.recipient, amount: this.amount, status });
    this.stage = "form";
    this.message = status + " · ₹" + this.amount + " to " + this.recipient;
  }
  reset() {
    this.logged = false;
    this.balance = 5000;
    this.history = [];
    this.stage = "form";
    this.message = "";
    this.select(0);
  }
  select(n: number) {
    clearInterval(this.timer);
    this.at.set(n);
  }
  play() {
    this.select(0);
    this.timer = window.setInterval(() => {
      this.at.update((x) => x + 1);
      if (this.at() === 7) clearInterval(this.timer);
    }, 1050);
  }
  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
