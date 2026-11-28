"use client"

import { useFavorites } from "@/store/useFavorites";

type Props = { name: string };

export default function FavoriteButton({name} : Props){
    const toggle = useFavorites((f) => f.toggle);
    const favorites = useFavorites((f) => f.favorites);

    return <button onClick={(e) => {toggle(name); e.preventDefault()}}>{favorites.includes(name) ? "❤️" : "🤍"}</button>
}