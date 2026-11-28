const BASE = "https://pokeapi.co/api/v2";

export async function fetchPokemonPage(offset: number, limit = 20) {
    const res = await fetch(`${BASE}/pokemon?limit=${limit}&offset=${offset}`);

    if (!res.ok) throw new Error("Falha ao carregar a lista");

    return res.json() as Promise<{
        count: number;
        next: string | null;
        results: { name: string; url: string }[];
    }>
}

export async function fetchPokemon(name: string) {
  const res = await fetch(`${BASE}/pokemon/${name}`);
  if (!res.ok) throw new Error("Pokémon não encontrado");
  return res.json();
}

export const getId = (url: string) => Number(url.split("/").filter(Boolean).pop());

export const imgUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;