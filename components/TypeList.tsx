"use client";

import { fetchPokemonType, getId, imgUrl } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import PokemonGridSkeleton from "./PokemonGridSkeleton";
import PokemonCard from "./PokemonCard";

export default function TypeList({ type }: { type: string }) {
    const { data, status, error } = useQuery({
        queryKey: ["type", type],
        queryFn: () => fetchPokemonType(type),
    });

    if (status === "pending") return <PokemonGridSkeleton/>;
    if (status === "error") return <p>Erro: {error.message}</p>;

    const pokemons = data.pokemon.map((p) => p.pokemon);

    return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
      {pokemons.map((p) => {
        const id = getId(p.url);
        return <PokemonCard key={id} id={id} name={p.name}  />
      })}
    </div>
  );
}