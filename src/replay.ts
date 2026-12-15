// Deterministic snapshots for the teaching simulator. No banking requests.
export const cases = [
  "Normal payment",
  "Duplicate request",
  "Insufficient funds",
  "Concurrent transfers",
  "Cancel during hold",
  "Ledger mismatch",
  "AI unavailable",
  "Backend outage",
];
export const layers = [
  [
    "Angular",
    "Collect the amount and beneficiary. Show a preview before sending.",
    "Transfer details → preview",
  ],
  [
    "Spring Security",
    "Identify the caller and check access to the requested account.",
    "Authenticated user → controller",
  ],
  [
    "Transfer service",
    "Validate the transfer, reuse prior results and evaluate the Java fraud rules.",
    "TransferService.java",
  ],
  [
    "Ledger & MySQL",
    "Apply debit and credit together. Compare account balances with ledger totals.",
    "LedgerService.java",
  ],
  [
    "AI assistant",
    "An optional explanation can summarize a result. It has no authority to move funds. This layer is a proposed extension.",
    "Illustrative integration",
  ],
];
export interface Frame {
  layer: number;
  title: string;
  detail: string;
  code: string;
  sender: number;
  receiver: number;
  posted: number;
  status: string;
}
export function replay(id: number) {
  const amount = id === 4 ? 10000 : id === 2 ? 15000 : id === 3 ? 7000 : 2500;
  let sender = 10000,
    receiver = 2000,
    posted = 0;
  const frames: Frame[] = [];
  function add(
    layer: number,
    title: string,
    detail: string,
    code: string,
    status = "Processing",
  ) {
    frames.push({
      layer,
      title,
      detail,
      code,
      sender,
      receiver,
      posted,
      status,
    });
  }
  add(
    0,
    "Preview ₹" + amount.toLocaleString("en-IN"),
    id === 3
      ? "Two payments of ₹7,000 compete for the same ₹10,000 balance."
      : "A sample customer selects a beneficiary. No balance changes at preview.",
    "POST /api/transfers/preview",
    "Preview",
  );
  add(
    1,
    "Check account access",
    "The API authenticates the caller and passes the current user to the controller.",
    "transferService.startTransfer(user, request, deviceId)",
  );
  add(
    2,
    "Look up the request key",
    "No earlier result exists for this request. The service can start validation.",
    "transactionRepository.findByIdempotencyKey(request.getIdempotencyKey())",
  );
  if (id === 7) {
    add(
      2,
      "Stop before posting",
      "The service fails before it writes to the ledger. No funds move in this simulated outage.",
      "HTTP 503 · Service unavailable",
      "Unavailable",
    );
    return frames;
  }
  if (amount > sender) {
    add(
      2,
      "Reject before posting",
      "The amount exceeds available funds. Neither account changes.",
      "amount.compareTo(accountService.getAvailableBalance(sender)) > 0",
      "Rejected",
    );
    return frames;
  }
  add(
    2,
    "Evaluate five Java rules",
    "Checks include device history, transaction frequency, amount, time and recipient activity. This example continues without an OTP challenge.",
    "fraudCheckService.check(sender, receiver, amount, deviceId)",
  );
  if (id === 4) {
    add(
      2,
      "Start the one-hour hold",
      "The sample uses a new payee and an eligible amount. A hold is pending. Balances here show posted amounts only.",
      "TransactionStatus.ON_HOLD",
      "On hold",
    );
    add(
      2,
      "Cancel at minute 12",
      "The customer cancels before release. No debit or credit is posted.",
      "tx.setStatus(TransactionStatus.CANCELLED);",
      "Cancelled",
    );
    return frames;
  }
  add(
    3,
    "Lock accounts in order",
    "The ledger locks the smaller account ID first and rechecks funds before moving money.",
    "if (sender.getId() < receiver.getId()) { lock(sender); lock(receiver); }",
  );
  sender -= amount;
  receiver += amount;
  posted = amount;
  add(
    3,
    "Commit both entries",
    "One debit and one matching credit commit together. The combined balance stays ₹12,000.",
    "sender.setBalance(sender.getBalance().subtract(amount));\nreceiver.setBalance(receiver.getBalance().add(amount));",
    "Posted",
  );
  switch (id) {
    case 1:
      add(
        2,
        "Replay the same key",
        "A retry after the first commit returns the existing transfer. No second debit is created.",
        "transactionRepository.findByIdempotencyKey(request.getIdempotencyKey())",
        "Reused",
      );
      break;
    case 3:
      add(
        3,
        "Recheck the second payment",
        "The second transfer now sees ₹3,000. It cannot debit another ₹7,000.",
        "if (sender.getBalance().compareTo(amount) < 0) { return false; }",
        "Second rejected",
      );
      break;
    case 5:
      sender += 100;
      add(
        3,
        "Detect a ₹100 discrepancy",
        "For this exercise the stored sender balance drifts by ₹100. Reconciliation flags the difference without changing the ledger.",
        "credits − debits ≠ stored balance",
        "Mismatch",
      );
      break;
    case 6:
      add(
        4,
        "Keep the original decision",
        "The proposed explanation model times out. Show the recorded payment status and avoid resubmitting the payment.",
        "Explanation unavailable → use recorded result",
        "Fallback",
      );
      break;
    default:
      add(
        0,
        "Show the receipt",
        "The client displays a single completed transaction in the history.",
        "TransactionStatus.COMPLETED",
        "Completed",
      );
  }
  return frames;
}
