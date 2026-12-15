import { Component } from "@angular/core";

import { modules } from "./data";
export function simulate(amount: number, scenario: string) {
  if (!Number.isFinite(amount) || amount <= 0 || !Number.isSafeInteger(amount))
    return "400 · Enter a positive whole rupee amount.";
  if (scenario === "Frozen account") return "403 · Account frozen. No debit.";
  if (amount > 5000) return "422 · Insufficient funds. No debit.";
  if (scenario === "Review required") return "202 · Pending review. No debit.";
  return "201 · Transfer recorded. Remaining balance ₹" + (5000 - amount);
}
@Component({
  selector: "bank-lab",

  templateUrl: "lab.html",
})
export class Lab {
  modules = modules;
  selected = modules[0];
  opened = false;
  result = "";
  send(n: number, s: string) {
    this.result = simulate(n, s);
  }
}
