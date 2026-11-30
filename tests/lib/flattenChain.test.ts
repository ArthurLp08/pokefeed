import { describe, it, expect } from "vitest";
import { flattenChain } from "../../lib/api";
import type { EvolutionNode } from "../../lib/api";

const charmander: EvolutionNode = {
  species: { name: "charmander" },
  evolves_to: [
    {
      species: { name: "charmeleon" },
      evolves_to: [{ species: { name: "charizard" }, evolves_to: [] }],
    },
  ],
};

const ditto: EvolutionNode = {
  species: { name: "ditto" },
  evolves_to: [],
};

const eevee: EvolutionNode = {
  species: { name: "eevee" },
  evolves_to: [
    { species: { name: "vaporeon" }, evolves_to: [] },
    { species: { name: "jolteon" }, evolves_to: [] },
    { species: { name: "flareon" }, evolves_to: [] },
  ],
};

describe("flattenChain", () => {
  it("should return the names in order for a linear chain", () => {
    expect(flattenChain(charmander)).toEqual(["charmander", "charmeleon", "charizard"]);
  });

  it("should return only the Pokémon itself when it has no evolutions", () => {
    expect(flattenChain(ditto)).toEqual(["ditto"]);
  });

  it("should return the parent and all children, in order, when there are multiple evolutions", () => {
    expect(flattenChain(eevee)).toEqual(["eevee", "vaporeon", "jolteon", "flareon"]);
  });
});
