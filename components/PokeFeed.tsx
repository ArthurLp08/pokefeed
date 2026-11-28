"use client";

import { fetchPokemonPage, getId, imgUrl } from "@/lib/api";
import { useInfiniteQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useEffect, useRef } from "react";
import FavoriteButton from "./FavoriteButton";

export default function PokeFeed() {

    const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } =
        useInfiniteQuery({
            queryKey: ["pokemon-list"],
            queryFn: ({ pageParam }) => fetchPokemonPage(pageParam),
            initialPageParam: 0,
            getNextPageParam: (last, pages) => last.next ? pages.length * 20 : undefined,

        })


    const sentinel = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = sentinel.current;
        if (!el) return;
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && hasNextPage && !isFetchingNextPage) fetchNextPage();
        });
        obs.observe(el);
        return () => obs.disconnect();
    }, [hasNextPage, isFetchingNextPage, fetchNextPage])



    if (status === "pending") return <p>Carregando...</p>;
    if (status === "error") return <p>Erro ao carregar.</p>;

    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {data.pages.flatMap((p) => p.results).map((p) => {
                    const id = getId(p.url);
                    return (
                        <Link
                            key={id}
                            href={`/pokemon/${p.name}`}
                            className="rounded-xl border p-4 text-center hover:shadow-lg"
                        >
                            <img
                                src={imgUrl(id)}
                                alt={p.name}
                                loading="lazy"
                                className="mx-auto h-28"
                            />
                            <p className="capitalize font-semibold">#{id} {p.name}</p>
                            <FavoriteButton name={p.name} />
                        </Link>
                    );
                })}
            </div>

            <div ref={sentinel} className="h-10" />
            {isFetchingNextPage && <p>Carregando mais...</p>}
        </>
    );

}