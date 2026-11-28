import Link from "next/link";
import FavoriteButton from "./FavoriteButton";
import { imgUrl } from "@/lib/api";

type Props = { id: number; name: string };

export default function PokemonCard({id, name}: Props) {
    return(
    <Link
        key={id}
        href={`/pokemon/${name}`}
        className="rounded-xl border p-4 text-center hover:shadow-lg"
    >
        <img
            src={imgUrl(id)}
            alt={name}
            loading="lazy"
            className="mx-auto h-28"
        />
        <p className="capitalize font-semibold">#{id} {name}</p>
        <FavoriteButton name={name} />
    </Link>
    );
}