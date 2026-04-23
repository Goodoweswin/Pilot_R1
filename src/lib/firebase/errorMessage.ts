export function formatFirebaseError(error: unknown, fallback: string): string {
  if (!error || typeof error !== "object") {
    return fallback;
  }

  const code = "code" in error && typeof error.code === "string" ? error.code : "";
  const message =
    "message" in error && typeof error.message === "string" ? error.message : "";

  if (code.includes("permission-denied")) {
    return `Firestore permission denied. Check Firestore Rules. [${code}]`;
  }

  if (code.includes("unauthenticated")) {
    return `You are not authenticated. Please sign in again. [${code}]`;
  }

  if (code.includes("failed-precondition")) {
    return `Firestore query requires additional setup (index or config). [${code}]`;
  }

  if (code.includes("unavailable")) {
    return `Firebase service is unavailable right now. Please retry. [${code}]`;
  }

  if (code) {
    return `${message || fallback} [${code}]`;
  }

  return message || fallback;
}
