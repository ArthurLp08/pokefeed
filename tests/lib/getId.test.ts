import { describe, expect, it } from "vitest";
import { getId } from "../../lib/api";

describe("getId", () => {
    it("should extract the id from the url with slash at the end", () => {
        expect(getId("https://pokeapi.co/api/v2/pokemon/25/")).toBe(25)
    })
    it("should extract the id from the url with no slash at the end", () => {
        expect(getId("https://pokeapi.co/api/v2/pokemon/25")).toBe(25)
    })
    it("should extract the id from the url (bigger id)", () => {
        expect(getId("https://pokeapi.co/api/v2/pokemon/10033/")).toBe(10033)
    })
})