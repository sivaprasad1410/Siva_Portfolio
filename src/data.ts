export const links: Record<string, string> = {
  GitHub: "https://github.com/sivaprasad1410",
  LinkedIn: "https://www.linkedin.com/in/sivaprasad-r-ss1410",
  Email: "mailto:sharsiv1410@gmail.com",
};
export const skills = [
  [
    "Java",
    "SafeBank AI · NPTEL Elite",
    "I use Java to express rules about accounts, beneficiaries and transfers. I earned 97% in NPTEL Programming in Java.",
  ],
  [
    "Spring Boot",
    "SafeBank AI",
    "Spring Boot exposes banking operations to the Angular client through REST endpoints.",
  ],
  [
    "Spring Data JPA",
    "SafeBank AI",
    "The transaction repository checks the request key so that a retry can return the original transfer.",
  ],
  [
    "Hibernate",
    "SafeBank AI",
    "Hibernate maps banking entities to relational tables through JPA.",
  ],
  [
    "MySQL",
    "SafeBank AI",
    "Accounts and transaction history need durable, related records.",
  ],
  [
    "Angular",
    "SafeBank AI",
    "The admin dashboard supports account management, watchlists and suspicious transaction review.",
  ],
  [
    "TypeScript",
    "SafeBank AI",
    "TypeScript defines the data the Angular dashboard expects from the API.",
  ],
  [
    "REST APIs",
    "SafeBank AI",
    "The client requests account information and submits transfers through HTTP.",
  ],
  [
    "Git & GitHub",
    "Development tools",
    "I track code changes with Git and share projects through GitHub. I also use Postman to inspect API responses.",
  ],
];
export const modules = [
  [
    "Authentication",
    "JWT · BCrypt · Roles",
    "BCrypt protects stored passwords. After sign-in, the API uses tokens and role checks to control access.",
  ],
  [
    "Fund transfer",
    "Beneficiaries · OTP",
    "A customer chooses a beneficiary and verifies a transfer with a one-time password. Transaction history records the outcome.",
  ],
  [
    "Risk review",
    "Watchlist · Blocking",
    "Suspicious transactions can be flagged for review and blocked. The review screen brings those decisions together.",
  ],
  [
    "Admin dashboard",
    "Angular · Reports",
    "Administrators manage users and accounts, review suspicious activity and generate reports.",
  ],
  [
    "Audit logging",
    "Traceability",
    "Audit entries help an administrator trace actions during a review. Passwords and OTPs should stay out of logs.",
  ],
  [
    "Account controls",
    "Freeze · Unfreeze",
    "An administrator can freeze an account and restore access after review. Account status and individual transaction blocks are separate controls.",
  ],
];
export const projects = [
  {
    slug: "safebank",
    name: "SafeBank AI",
    status: "Featured project",
    tags: "Java · Spring Boot · Angular · MySQL",
    pitch:
      "How can a bank review a suspicious transfer without locking every customer out of their account?",
    done: "I built account management, beneficiary registration, transfers, history and complaints. The Angular admin dashboard includes watchlists, transaction review, reports and account controls.",
    next: "Test simultaneous transfers, duplicate requests and recovery when a transfer is interrupted.",
    schema:
      "Account → Transfer → Audit entry · Beneficiary belongs to a customer",
    api: "POST /api/transfers/preview · POST /api/transfers · POST /api/transfers/{id}/verify-otp",
    decision:
      "Separate authentication from authorization. A valid token identifies the caller, but the service still needs to check ownership and account status.",
    test: "Check expired OTPs, frozen accounts and concurrent debits. Verify that failed transfers leave balances intact and sensitive values stay out of logs.",
    action: "Trace transfer",
    steps: [
      ["Angular", "Choose a beneficiary and amount."],
      ["REST API", "Submit the request over HTTPS."],
      ["Access control", "Check the token, role and ownership."],
      ["Transfer service", "Validate the account and check the request key."],
      ["Risk review", "Allow, block, request OTP or route to review."],
      ["MySQL", "Record the approved transfer and balance changes together."],
      ["Audit", "Record the outcome without sensitive credentials."],
      ["Response", "Update the transaction history."],
    ],
  },
];
