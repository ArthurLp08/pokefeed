"use client"

import Link from "next/link";
import FavoriteButton from "./FavoriteButton";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchPokemon, getTypeColor, imgUrl } from "@/lib/api";

type Props = { id: number; name: string };

export default function PokemonCard({id, name}: Props) {
    const queryClient = useQueryClient();

    const prefetch = () => {
        void queryClient.prefetchQuery({
                queryKey: ["pokemon", name],
                queryFn: () => fetchPokemon(name),
        })
    }

    const pokemon = useQuery({
        queryKey: ["pokemon", name],
        queryFn: () => fetchPokemon(name),
    })
    
    const color = getTypeColor(pokemon.data?.types[0].type.name)
    
    return(
    <Link
        key={id}
        href={`/pokemon/${name}`}
        className="rounded-xl p-4 text-center hover:shadow-lg flex flex-row"
        onMouseEnter={prefetch}
        style={{backgroundColor:  color }}
    >
        <div className="flex flex-col w-[50%]">
        <p className="capitalize font-semibold">#{id} {name}</p>
        {pokemon.data?.types.map((t) => {
            return <label key={t.type.name} className="capitalize bg-[#ffffff3a] rounded-2xl mb-1">{t.type.name}</label>
        })}
        </div>
        <div className="flex flex-row w-[50%]">
            <img
            src={imgUrl(id)}
            alt={name}
            loading="lazy"
            className="mx-auto h-28"
        />
                <FavoriteButton name={name} />
        </div>


    </Link>
    );
}