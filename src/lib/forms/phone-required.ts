/** Phone stays mandatory unless a section button explicitly turns it off. */
export function isPhoneMandatory(...flags: unknown[]): boolean {
  return !flags.some((flag) => flag === false || flag === 'false');
}

export function phoneRequiredKey(formTypeKey: string): string {
  if (formTypeKey === 'formType') return 'phoneRequired';
  return formTypeKey.replace(/FormType$/, 'PhoneRequired');
}

export function isFormPhoneRequired(
  source: Record<string, unknown> | null | undefined,
  formTypeKey: string
): boolean {
  if (!source) return true;
  return isPhoneMandatory(source[phoneRequiredKey(formTypeKey)]);
}
