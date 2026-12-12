/**
 * Blocks deployment while owner-specific placeholders are still in the code.
 * Fix the values in src/lib/constants.ts — do not delete this test.
 */
import { describe, it, expect } from "vitest";
import { SITE_CONFIG } from "@/lib/constants";

describe("launch readiness", () => {
  it("has a real WhatsApp number", () => {
    expect(SITE_CONFIG.whatsappNumber).toMatch(/^49\d{9,12}$/);
  });

  it("has a real street address for the Impressum (§ 5 DDG)", () => {
    expect(SITE_CONFIG.address.street).not.toMatch(/\[|\]/);
  });
});
