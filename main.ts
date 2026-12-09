// A phone that has seen its owner before coffee, telling the truth.
// Face ID keeps receipts the camera roll would rather forget.
import * as fs from "node:fs";
import * as path from "node:path";

interface EntrySpec {
  readonly destination: string;
  readonly encoding: BufferEncoding;
  readonly minChars: number;
  readonly maxChars: number;
  readonly spokenByPhone: string;
}

const spec: EntrySpec = {
  destination: "/output/entry.txt",
  encoding: "utf8",
  minChars: 1,
  maxChars: 200,
  spokenByPhone:
    "I unlock for you at 6 a.m. — one eye open, toothpaste on your chin. Your dating-profile photos? I don't know her.",
};

function validate(candidate: string, limits: EntrySpec): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const count = [...candidate].length;
  if (count < limits.minChars || count > limits.maxChars) {
    throw new Error(`entry length ${count} outside ${limits.minChars}-${limits.maxChars}`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  return candidate;
}

function emit(specToUse: EntrySpec): void {
  const checked = validate(specToUse.spokenByPhone, specToUse);
  fs.mkdirSync(path.dirname(specToUse.destination), { recursive: true });
  fs.writeFileSync(specToUse.destination, checked, specToUse.encoding);
}

emit(spec);
