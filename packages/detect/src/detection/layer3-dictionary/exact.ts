import type { DictionaryRule } from "../../policy/schema";
import type { Finding } from "../types";
import { normalizeText } from "../normalize";

const WORD_CHAR_RE = /^[\p{L}\p{N}_]$/u;
const HEBREW_CHAR_RE = /^[\u0590-\u05FF]$/;

function buildTermRegex(term: string, caseSensitive: boolean): RegExp | null {
  // Normalize terms with the same pipeline used on prompt text so accented
  // characters (e.g. "confidentialité", "nómina") and smart quotes match.
  const trimmed = normalizeText(term).trim();
  if (!trimmed) return null;

  const escapedTerm = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const chars = Array.from(trimmed);
  const firstChar = chars[0] ?? "";
  const lastChar = chars[chars.length - 1] ?? "";

  const startsWithWord = WORD_CHAR_RE.test(firstChar);
  const endsWithWord = WORD_CHAR_RE.test(lastChar);

  // Hebrew single-letter prefixes (ה, ב, ל, מ, ו, כ, ש) attach directly to the
  // start of a word (e.g. "הסודי", "לתלוש שכר"). Allow them on Hebrew terms of
  // 3+ characters while still blocking unrelated roots (e.g. "יסודי").
  const hebrewPrefix =
    HEBREW_CHAR_RE.test(firstChar) && chars.length >= 3
      ? "(?:[הבלמוכש])?"
      : "";

  const prefix = startsWithWord ? `(?<![\\p{L}\\p{N}_])${hebrewPrefix}` : "";
  const suffix = endsWithWord ? `(?![\\p{L}\\p{N}_])` : "";
  const flags = caseSensitive ? "gu" : "giu";

  return new RegExp(`${prefix}${escapedTerm}${suffix}`, flags);
}

export function runExactDictionaryRule(
  text: string,
  rule: DictionaryRule
): Finding[] {
  const findings: Finding[] = [];

  for (const term of rule.terms) {
    const re = buildTermRegex(term, rule.caseSensitive);
    if (!re) continue;

    let match: RegExpExecArray | null;
    while ((match = re.exec(text)) !== null) {
      findings.push({
        ruleId: rule.id,
        ruleName: rule.name,
        severity: rule.severity,
        action: rule.action,
        matchedText: match[0].slice(0, 200),
        startOffset: match.index,
        endOffset: match.index + match[0].length,
      });
    }
  }

  return findings;
}
