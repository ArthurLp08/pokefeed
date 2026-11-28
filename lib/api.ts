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