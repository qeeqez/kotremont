// URLSearchParams keeps line breaks, literal plus signs and user-entered
// punctuation inside the message, even while the draft is being edited.
export function whatsAppHref(account: string, draft?: string) {
  if (!draft?.trim()) return account;
  const url = new URL(account);
  url.searchParams.set("text", draft);
  return url.href;
}
