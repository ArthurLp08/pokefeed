"use client";

import { fetchPokemon, getStatLabel } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import EvolutionChain from "./EvolutionChain";
import { getTypeColor } from "@/lib/api";
import StatBar from "./StatBar";

export default function PokemonDetail({ name }: { name: string }) {
  const { data, isPending, error } = useQuery({
    queryKey: ["pokemon", name],
    queryFn: () => fetchPokemon(name),
  });

  if (isPending) return <p className="p-6">Carregando...</p>;
  if (error) return <p className="p-6">Erro: {error.message}</p>;

  const color = getTypeColor(data.types[0].type.name);

  return (
    <main className="p-6 w-full mx-auto flex flex-col items-center">
      <div
        className="max-w-5xl w-full flex flex-col items-center rounded-3xl mb-4"
        style={{ backgroundColor: color }}
      >
        <div className="w-full px-3 md:px-16 py-2">
          <Link href="/" className="text-sm underline">
            ← Voltar
          </Link>
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-col">
              <h1 className="capitalize text-3xl font-bold mt-4">
                {data.name}
              </h1>
              <div className="flex flex-row">
                {data?.types.map((t) => {
                  return (
                    <label
                      key={t.type.name}
                      className="capitalize bg-[#ffffff3a] rounded-2xl mr-1 mb-1 px-10 py-1"
                    >
                      {t.type.name}
                    </label>
                  );
                })}
              </div>
            </div>
            <p className="font-bold text-3xl">#{data?.id}</p>
          </div>

          <img
            src={data.sprites.other["official-artwork"].front_default}
            alt={data.name}
            className="h-64 mx-auto"
          />
        </div>
      </div>
      <div className="max-w-5xl w-full flex flex-col md:flex-row not-md:items-center not-md:text-center">
        <div className="mr-5 w-full flex flex-col not-md:items-center">
          <h1>Status</h1>
          <ul className="space-y-1">
            {data.stats.map((s) => (
              <li className="flex flex-row items-center" key={s.stat.name}>
                {getStatLabel(s.stat.name)}{" "}
                <StatBar label={s.stat.name} value={s.base_stat} />{" "}
                {s.base_stat}
              </li>
            ))}
          </ul>
        </div>
        <EvolutionChain id={data.id} />
      </div>
    </main>
  );
}
