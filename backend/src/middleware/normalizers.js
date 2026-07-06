export function normalizePhone(value) {
  if (typeof value !== "string") return null;
  let v = value.trim().replace(/\s|-/g, "");
  if (v.startsWith("+")) v = v.slice(1);
  if (v.startsWith("91") && v.length === 12) v = v.slice(2);
  return /^\d{10}$/.test(v) ? v : null;
}

export function phoneValidator(value) {
  return normalizePhone(value) !== null;
}
