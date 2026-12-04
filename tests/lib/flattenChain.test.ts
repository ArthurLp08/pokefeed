import { describe, it, expect } from "vitest";
import { flattenChain } from "../../lib/api";
import type { EvolutionNode } from "../../lib/api";

const species = (name: string, id: number) => ({
  name,
  url: `https://pokeapi.co/api/v2/pokemon-species/${id}/`,
});

const charmander: EvolutionNode = {
  species: species("charmander", 4),
  evolves_to: [
    {
      species: species("charmeleon", 5),
      evolves_to: [{ species: species("charizard", 6), evolves_to: [] }],
    },
  ],
};

const ditto: EvolutionNode = {
  species: species("ditto", 132),
  evolves_to: [],
};

const eevee: EvolutionNode = {
  species: species("eevee", 133),
  evolves_to: [
    { species: species("vaporeon", 134), evolves_to: [] },
    { species: species("jolteon", 135), evolves_to: [] },
    { species: species("flareon", 136), evolves_to: [] },
  ],
};

const names = (node: EvolutionNode) => flattenChain(node).map((s) => s.name);

describe("flattenChain", () => {
  it("should return the names in order for a linear chain", () => {
    expect(names(charmander)).toEqual(["charmander", "charmeleon", "charizard"]);
  });

  it("should return only the Pokémon itself when it has no evolutions", () => {
    expect(names(ditto)).toEqual(["ditto"]);
  });

  it("should return the parent and all children, in order, when there are multiple evolutions", () => {
    expect(names(eevee)).toEqual(["eevee", "vaporeon", "jolteon", "flareon"]);
  });

  it("should keep the url of each species", () => {
    expect(flattenChain(ditto)).toEqual([
      { name: "ditto", url: "https://pokeapi.co/api/v2/pokemon-species/132/" },
    ]);
  });
});