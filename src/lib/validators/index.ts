/**
 * Input validators — server-side + client-side.
 * Use these in API routes BEFORE any DB call to prevent SQL injection,
 * invalid data, and abuse.
 *
 * Uses pure regex + length checks — no external deps, zero bundle impact.
 */

export type ValidationResult<T> = { ok: true; value: T } | { ok: false; error: string };

// ─────────────────────────────────────────────────────────────
// Email — RFC 5322 simplified
// ─────────────────────────────────────────────────────────────
const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
export function validateEmail(email: unknown): ValidationResult<string> {
  if (typeof email !== "string") return { ok: false, error: "Email must be a string" };
  const trimmed = email.trim().toLowerCase();
  if (trimmed.length < 5 || trimmed.length > 254) return { ok: false, error: "Email length invalid" };
  if (!EMAIL_RE.test(trimmed)) return { ok: false, error: "Invalid email format" };
  return { ok: true, value: trimmed };
}

// ─────────────────────────────────────────────────────────────
// Password — min 8 chars, at least 1 letter + 1 number
// ─────────────────────────────────────────────────────────────
export function validatePassword(pw: unknown): ValidationResult<string> {
  if (typeof pw !== "string") return { ok: false, error: "Password must be a string" };
  if (pw.length < 8) return { ok: false, error: "Password must be at least 8 characters" };
  if (pw.length > 128) return { ok: false, error: "Password too long" };
  if (!/[a-zA-Z]/.test(pw)) return { ok: false, error: "Password must contain at least one letter" };
  if (!/[0-9]/.test(pw)) return { ok: false, error: "Password must contain at least one number" };
  return { ok: true, value: pw };
}

// ─────────────────────────────────────────────────────────────
// Phone — Indian format +91XXXXXXXXXX or 0XXXXXXXXXX
// ─────────────────────────────────────────────────────────────
const PHONE_RE = /^(\+91[\-\s]?)?[6-9]\d{9}$/;
export function validatePhone(phone: unknown): ValidationResult<string> {
  if (typeof phone !== "string") return { ok: false, error: "Phone must be a string" };
  const cleaned = phone.replace(/[\-\s]/g, "");
  if (!PHONE_RE.test(cleaned)) return { ok: false, error: "Invalid Indian phone number" };
  return { ok: true, value: cleaned };
}

// ─────────────────────────────────────────────────────────────
// Roll number — alphanumeric + hyphen, max 20 chars
// ─────────────────────────────────────────────────────────────
const ROLL_RE = /^[A-Za-z0-9\-]{1,20}$/;
export function validateRollNo(roll: unknown): ValidationResult<string> {
  if (typeof roll !== "string") return { ok: false, error: "Roll no must be a string" };
  if (!ROLL_RE.test(roll)) return { ok: false, error: "Roll no must be alphanumeric (max 20 chars)" };
  return { ok: true, value: roll.toUpperCase() };
}

// ─────────────────────────────────────────────────────────────
// Generic string — sanitize + length-check
// ─────────────────────────────────────────────────────────────
export function validateString(
  val: unknown,
  field: string,
  opts: { min?: number; max?: number; required?: boolean } = {}
): ValidationResult<string> {
  const { min = 1, max = 1000, required = true } = opts;
  if (typeof val !== "string") {
    if (!required) return { ok: true, value: "" };
    return { ok: false, error: `${field} must be a string` };
  }
  const trimmed = val.trim();
  if (required && trimmed.length < min) return { ok: false, error: `${field} must be at least ${min} characters` };
  if (trimmed.length > max) return { ok: false, error: `${field} must be at most ${max} characters` };
  // Strip HTML tags (basic XSS defense — server should also escape on render)
  const sanitized = trimmed.replace(/<[^>]*>/g, "");
  return { ok: true, value: sanitized };
}

// ─────────────────────────────────────────────────────────────
// UUID
// ─────────────────────────────────────────────────────────────
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function validateUUID(uuid: unknown, field = "ID"): ValidationResult<string> {
  if (typeof uuid !== "string") return { ok: false, error: `${field} must be a string` };
  if (!UUID_RE.test(uuid)) return { ok: false, error: `${field} must be a valid UUID` };
  return { ok: true, value: uuid.toLowerCase() };
}

// ─────────────────────────────────────────────────────────────
// Role enum
// ─────────────────────────────────────────────────────────────
const VALID_ROLES = ["founder", "super_admin", "admin", "teacher", "student", "parent"] as const;
export type Role = (typeof VALID_ROLES)[number];
export function validateRole(role: unknown): ValidationResult<Role> {
  if (typeof role !== "string") return { ok: false, error: "Role must be a string" };
  if (!VALID_ROLES.includes(role as Role)) return { ok: false, error: `Role must be one of: ${VALID_ROLES.join(", ")}` };
  return { ok: true, value: role as Role };
}

// ─────────────────────────────────────────────────────────────
// OTP (6-digit)
// ─────────────────────────────────────────────────────────────
export function validateOTP(otp: unknown): ValidationResult<string> {
  if (typeof otp !== "string") return { ok: false, error: "OTP must be a string" };
  if (!/^\d{6}$/.test(otp)) return { ok: false, error: "OTP must be exactly 6 digits" };
  return { ok: true, value: otp };
}

// ─────────────────────────────────────────────────────────────
// Pagination params
// ─────────────────────────────────────────────────────────────
export function validatePagination(query: { page?: string; limit?: string }): {
  page: number;
  limit: number;
  offset: number;
} {
  const page = Math.max(1, parseInt(query.page ?? "1", 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit ?? "20", 10) || 20));
  return { page, limit, offset: (page - 1) * limit };
}
