"use client";

import { fetchPokemon, getTypeColor } from "@/lib/api";
import { useDebounce } from "@/hooks/useDebounce";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";

export default function PokemonSearch() {
  const [term, setTerm] = useState("");
  const debouncedTerm = useDebounce(term.trim().toLowerCase(), 500);

  const { data, isFetching, error } = useQuery({
    queryKey: ["pokemon", debouncedTerm],
    queryFn: () => fetchPokemon(debouncedTerm),
    enabled: debouncedTerm.length > 0,
    retry: false,
  });

  const color = getTypeColor(data?.types[0].type.name);

  return (
    <section className="mb-6">
      <input
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Buscar Pokémon pelo nome (ex.: pikachu)"
        className="w-full rounded-4xl bg-[#ccc] p-3"
      />

      {debouncedTerm && isFetching && <p className="mt-3">Buscando...</p>}
      {debouncedTerm && error && (
        <p className="mt-3">
          Nenhum Pokémon encontrado para "{debouncedTerm}".
        </p>
      )}

      {data && debouncedTerm && (
        <Link
          href={`/pokemon/${data.name}`}
          className="mt-3 flex items-center gap-4 rounded-xl p-4 hover:shadow-lg"
          style={{ backgroundColor: color }}
        >
          <img
            src={data.sprites.other["official-artwork"].front_default}
            alt={data.name}
            className="h-20"
          />
          <p className="capitalize font-semibold">
            #{data.id} {data.name}
          </p>
          {data?.types.map((t) => {
            return (
              <label key={t.type.name} className="px-5 capitalize bg-[#ffffff3a] rounded-2xl mb-1">
                {t.type.name}
              </label>
            );
          })}
        </Link>
      )}
    </section>
  );
}
