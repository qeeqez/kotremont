import {describe, expect, it} from "vite-plus/test";
import {whatsAppHref} from "./whatsapp";

const account = "https://wa.me/123456789";

describe("WhatsApp inquiries", () => {
  it("preserves a multiline draft as a single editable message", () => {
    const draft = "Antalya • Konyaaltı\n5m² + 8m² & 20%\n#1? 📷";
    const url = new URL(whatsAppHref(account, draft));
    expect(url.origin + url.pathname).toBe(account);
    expect([...url.searchParams]).toEqual([["text", draft]]);
    expect(url.hash).toBe("");
  });

  it("keeps a direct chat available when the draft is cleared", () => {
    expect(whatsAppHref(account, "  \n")).toBe(account);
    expect(whatsAppHref(account)).toBe(account);
  });
});
