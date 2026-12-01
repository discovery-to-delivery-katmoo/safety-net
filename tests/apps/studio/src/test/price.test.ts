import { describe, it, expect } from "vitest";
import { priceFor } from "../lib/price";
describe("priceFor", () => {
  it("charges drop-ins 8 euros", () => expect(priceFor(false)).toBe(800));
  it("charges monthly members nothing", () => expect(priceFor(true)).toBe(0));
});
