

export default function PokemonCardSkeleton() {
    return(
        <div className="rounded-xl border p-4 text-center">
            <div className="h-28 w-28 mx-auto animate-pulse rounded-lg bg-gray-200"></div>
            <div className="mx-auto mt-2 h-4 w-24 animate-pulse rounded bg-gray-200" />
            <div className="mx-auto mt-2 h-6 w-6 animate-pulse rounded-full bg-gray-200" />
        </div>
    );
}