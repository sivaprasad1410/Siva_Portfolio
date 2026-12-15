// Multinomial Naive Bayes over word features. Training examples are authored,
// never collected from visitors. Class IDs are the portfolio topic names.
const examples: Record<string, string> = {
  "Duplicate payments":
    "duplicate repeated retry double click twice idempotency idempotent retries",
  Ledger:
    "ledger reconciliation debit credit difference mismatch balance books",
  Résumé:
    "get resume cv biodata pdf download copy save document curriculum vitae",
  Certificate:
    "certificate certifications nptel course grade mark elite score java exam result credential percentage",
  Authentication:
    "password hashing security secure login authentication jwt bcrypt roles otp authorized authorization tokens",
  "AI & fraud":
    "fraud ai intelligence risk models ml learning suspicious device rule decisions",
  GitHub: "github repositories repository repo git source code",
  LinkedIn: "linkedin professional network linkedin page",
  Contact: "email address contact reach mail message phone interview",
  Education:
    "college university graduated graduation academics academic studies education studied qualified qualification degree mca bsc padich padik",
  Availability:
    "intern positions roles hiring hire internship available open opportunities availability job career employment apply internship seeking",
  "Tech stack":
    "stack tools languages technologies coding programming skills frameworks frontend backend java typescript angular spring database mysql",
  SafeBank:
    "project portfolio bank banking safebank built build made created projects transfers demo developed applications payments showcase project work",
  "About Siva":
    "location city based hometown background introduction introduce experience lives hometown india tamil nagercoil yourself bio",
};
const tokenize = (s: string) => s.toLowerCase().match(/[a-z]+/g) || [];
const vocabulary = new Set(tokenize(Object.values(examples).join(" ")));
const classes = Object.entries(examples).map(([label, s]) => {
  const words = tokenize(s);
  const counts = new Map<string, number>();
  for (const w of words) counts.set(w, (counts.get(w) || 0) + 1);
  return { label, counts, total: words.length };
});
export function predict(s: string) {
  const words = tokenize(s).filter((w) => vocabulary.has(w));
  if (!words.length) return "";
  const rank = classes
    .map((c) => ({
      label: c.label,
      score: words.reduce(
        (sum, w) =>
          sum +
          Math.log(((c.counts.get(w) || 0) + 1) / (c.total + vocabulary.size)),
        0,
      ),
    }))
    .sort((a, b) => b.score - a.score);
  return rank[0].score - rank[1].score > 0.26 ? rank[0].label : "";
}
type Model = {
  availability(): Promise<string>;
  create(): Promise<{ prompt(s: string): Promise<string>; destroy(): void }>;
};
export const model = (
  globalThis as typeof globalThis & { LanguageModel?: Model }
).LanguageModel;
// Only allow the model to select a grounded answer. Never render free-form output.
export async function localChoice(question: string, topics: string[][]) {
  if (!model || (await model.availability()) !== "available") return -1;
  const session = await model.create();
  try {
    const text = await session.prompt(
      "Select the most relevant fact for the user question, or -1 if unsupported. Return only the integer index. Facts: " +
        JSON.stringify(
          topics.map(([title, fact], index) => ({ index, title, fact })),
        ) +
        " Question: " +
        JSON.stringify(question),
    );
    return /^\d+$/.test(text.trim()) ? Number(text) : -1;
  } finally {
    session.destroy();
  }
}
