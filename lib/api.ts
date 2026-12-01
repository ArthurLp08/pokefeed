const BASE = "https://pokeapi.co/api/v2";

export type PokemonListPage = {
  count: number;
  next: string | null;
  results: { name: string; url: string }[];
};

export type Pokemon = {
    id: number;
    name: string;
    height: number;
    weight: number;
    sprites: { other: { "official-artwork": {front_default: string}}};
    types: {type: {name: string}}[];
    stats: { base_stat: number; stat: {name: string}}[];
}

export type PokemonTypeResponse = {
  name: string;
  pokemon: { pokemon: { name: string; url: string } }[];
};

export type PokemonSpeciesResponse = {
  evolution_chain: {url: string}
};

export type EvolutionNode = {
  species: { name: string; url: string };
  evolves_to: EvolutionNode[];
};

export type PokemonEvolutionChainResponse = {
  chain: EvolutionNode
};

export const POKEMON_TYPES = [
  "normal", "fire", "water", "electric", "grass", "ice",
  "fighting", "poison", "ground", "flying", "psychic", "bug",
  "rock", "ghost", "dragon", "dark", "steel", "fairy",
] as const;

export const TYPE_COLORS: Record<string, string> = {
  normal: "#a8a77a",
  fire: "#ee8130",
  water: "#6390f0",
  electric: "#f7d02c",
  grass: "#7ac74c",
  ice: "#96d9d6",
  fighting: "#c22e28",
  poison: "#a33ea1",
  ground: "#e2bf65",
  flying: "#a98ff3",
  psychic: "#f95587",
  bug: "#a6b91a",
  rock: "#b6a136",
  ghost: "#735797",
  dragon: "#6f35fc",
  dark: "#705746",
  steel: "#b7b7ce",
  fairy: "#d685ad",
};

export const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

export const MAX_STAT = 200;

export const DEFAULT_TYPE_COLOR = "#cccccc";

export function getStatLabel(name: string): string {
  return STAT_LABELS[name] ?? name;
}


export async function fetchPokemonPage(offset: number, limit = 20) {
    const res = await fetch(`${BASE}/pokemon?limit=${limit}&offset=${offset}`);

    if (!res.ok) throw new Error("Falha ao carregar a lista");

    return res.json() as Promise<PokemonListPage>
}

export async function fetchPokemon(name: string) {
  const res = await fetch(`${BASE}/pokemon/${name}`);
  if (!res.ok) throw new Error("Pokémon não encontrado");
  return res.json() as Promise<Pokemon>;
}

export const getId = (url: string) => Number(url.split("/").filter(Boolean).pop());

export const imgUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

export async function fetchPokemonType(type: string) {
  const res = await fetch(`${BASE}/type/${type}`);
  if (!res.ok) throw new Error("Tipo não encontrado");
  return res.json() as Promise<PokemonTypeResponse>;
}

export async function fetchPokemonSpecies(id: number) { 
    const res = await fetch(`${BASE}/pokemon-species/${id}`);
    if (!res.ok) throw new Error("Especie não encontrado");
    return res.json() as Promise<PokemonSpeciesResponse>;
}

export async function fetchEvolutionChain(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Cadeia evolutiva não encontrada");
  return res.json() as Promise<PokemonEvolutionChainResponse>;
}

export function flattenChain(node: EvolutionNode): { name: string; url: string }[] {
  let names:{ name: string; url: string }[] = [node.species];


    for (let i = 0; i < node.evolves_to.length; i++) {
      names = [...names, ...flattenChain(node.evolves_to[i])];
    }



  return names;
}

export function getTypeColor(type?: string): string {
  return (type && TYPE_COLORS[type]) || DEFAULT_TYPE_COLOR;
}