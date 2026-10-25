export interface RecordWithCode {
  code?: unknown;
}

const recordCodePattern = /^[A-Z0-9]+(?:-[A-Z0-9]+)*$/;

export function normalizeRecordCode(value: string) {
  return value.trim().toUpperCase();
}

export function validateLocalRecordIdentity(
  label: string,
  name: string,
  code: string,
  records: readonly RecordWithCode[],
) {
  const normalizedName = name.trim();
  const normalizedCode = normalizeRecordCode(code);

  if (!normalizedName) return `${label} name cannot be blank.`;
  if (normalizedName.length > 120) return `${label} name must be 120 characters or fewer.`;
  if (!normalizedCode) return `${label} code cannot be blank.`;
  if (normalizedCode.length > 32) return `${label} code must be 32 characters or fewer.`;
  if (!recordCodePattern.test(normalizedCode)) {
    return `${label} code may contain only letters, numbers, and single hyphens.`;
  }

  const duplicate = records.some(
    (record) => typeof record.code === "string" && normalizeRecordCode(record.code) === normalizedCode,
  );
  return duplicate ? `${label} code ${normalizedCode} already exists.` : null;
}
