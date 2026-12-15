import { signal } from "@angular/core";
const file = "/Siva-Prasad.pdf";
export const resumeUrl = signal(file);
export const resumeNotice = signal("");
let preparing: Promise<void> | undefined;
export function warmResume() {
  return (preparing ??= import("./resume-bytes")
    .then(({ default: encoded }) => {
      const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
      resumeUrl.set(
        URL.createObjectURL(new Blob([bytes], { type: "application/pdf" })),
      );
    })
    .catch(() => {
      preparing = undefined;
    }));
}
export async function downloadResume() {
  await warmResume();
  const a = document.createElement("a");
  a.href = resumeUrl();
  a.download = "Siva-Prasad.pdf";
  a.target = "_blank";
  a.rel = "noopener";
  document.body.append(a);
  a.click();
  a.remove();
  resumeNotice.set(
    "If the download didn’t start, open the PDF and choose Save.",
  );
}
