"use client";

import { fetchPokemon } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { use } from "react";


export default function PokemonPage({ params, }: { params: Promise<{ name: string }> }) {
    const { name } = use(params);

    const { data, isPending, error } = useQuery({
        queryKey: ["pokemon", name],
        queryFn: () => fetchPokemon(name),
    });

    if (isPending) return <p className="p-6">Carregando...</p>;
    if (error) return <p className="p-6">Erro: {error.message}</p>;

    return (
        <main className="p-6 max-w-xl mx-auto">
            <Link href="/" className="text-sm underline">
                ← Voltar
            </Link>

            <h1 className="capitalize text-3xl font-bold mt-4">{data.name}</h1>

            <img
                src={data.sprites.other["official-artwork"].front_default}
                alt={data.name}
                className="h-64 mx-auto"
            />

            <p className="mb-4">
                Tipos: {data.types.map((t) => t.type.name).join(", ")}
            </p>

            <ul className="space-y-1">
                {data.stats.map((s) => (
                    <li key={s.stat.name}>
                        {s.stat.name}: {s.base_stat}
                    </li>
                ))}
            </ul>
        </main>
    );
}