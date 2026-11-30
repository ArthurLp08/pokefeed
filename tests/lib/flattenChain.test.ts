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
  it("devolve os nomes na ordem para uma cadeia linear", () => {
    expect(flattenChain(charmander)).toEqual(["charmander", "charmeleon", "charizard"]);
  });
  it("devolve apenas o pokemon (não tem evolução)", () => {
    expect(flattenChain(ditto)).toEqual(["ditto"]);
  });
  it("devolve todas as evoluções (não tem ordem, pokemon com multiplas evoluções)", () => {
    expect(flattenChain(eevee)).toEqual(["eevee","vaporeon", "jolteon", "flareon"])
  })
});
