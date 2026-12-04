import PokemonCardSkeleton from "./PokemonCardSkeleton";


export default function PokemonGridSkeleton() {
  const skeletonItems = Array.from({ length: 8 });
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
      {skeletonItems.map((_, i) => {
        return <PokemonCardSkeleton key={i} />;
      })}
    </div>
  );
}
